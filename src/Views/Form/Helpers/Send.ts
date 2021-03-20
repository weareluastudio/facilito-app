import { En } from 'Env/Strings'

// UTILS
import {
	changeReservations,
	sendAnswersToEmail,
	sendAnswersToWhatsapp,
	senPushNotification,
} from 'Utils/Forms'
import { saveEvents } from 'Utils/Events'
import { saveFormAnswer } from 'Utils/Answers'
import { parseDate } from 'Utils/Tools'

// RESPUESTAS
import { reduceAnswers, reduceDates } from './Answers'
import { updateProduct } from 'Utils/Products'
import { setGeoRefs } from './Tools'

// COMPONENTES
import paymentAlert, { pagaloPaymentAlert } from '../Components/CardPayment'

export const sendForm = async (
	reset: () => unknown,
	data: any,
	lang: En,
	formData: Form | undefined,
	defColors: string[],
	companyTokens: string[],
	geoReferences: React.MutableRefObject<FormAnswerItemContainer | {}>,
	companyID?: string,
	formId?: string
) => {
	// PROCESAR PAGO PARA MAMMAMARIA Y FRANKS
	if (data['payMethod'] === lang.form.cart.pay[1]) {
		if (companyID === 'mammamaria' || companyID === 'frankspizzawestmilford')
			await paymentAlert(lang, data.total.replace(formData?.badge, '').substr(1), companyID)
		if (companyID === 'elrinconcitony')
			await pagaloPaymentAlert(lang, data, formData?.badge || '', reset)
	}

	// PROCESAR PAGO RINCONCITO

	// ALERTA DE INICIO
	window.Alert({
		...lang.form.sendAlert,
		type: 'window',
	})

	//  OBTENER LOCALIZACIÓN
	let hasLocations: boolean =
		formData?.components.some(
			(component: BlockComponent) => component.name === 'geo' && component.switch_1
		) || false

	// DATOS
	if (formData?.components && hasLocations && Object.keys(geoReferences.current).length === 0)
		await setGeoRefs(formData.components, geoReferences, lang)
	let dataCopy = { ...data }

	// PRODUCTOS
	const productIds: [string, number, string, number][] = []
	const dataIDS: string[] = Object.keys(data)
	let haveProducts: boolean = false
	let totalPrice: number = 0

	// REFERENCIA DE WINDOW
	let windowReference: Window | null = null
	if (formData?.answersConnection?.methods.includes('whatsapp')) windowReference = window.open()

	// ARREGLAR PREGUNTAS
	dataIDS.forEach((id: string) => {
		// BUSCAR PREGUNTA
		const compQuest:
			| BlockComponent
			| undefined = formData?.components.find((component: BlockComponent) =>
			id.includes(component.id.toString())
		)

		// PRODUCTOS
		if (id.startsWith('summary')) totalPrice += data[id]
		if (id.startsWith('product')) {
			if (typeof data[id] === 'object')
				data[id].forEach((pData: any[]) =>
					productIds.push([pData[4], pData[3], pData[5], pData[6]])
				)
			haveProducts = true
		}

		// CREAR OBJETO
		dataCopy[id] = {
			answer: data[id],
			quest:
				id === 'total'
					? lang.form.summary.orderTotal
					: id === 'payMethod'
					? lang.form.cart.payTitle.replace(':', '')
					: id === 'shippingMethod'
					? lang.form.cart.shipping
					: compQuest
					? compQuest?.label
					: '',
		}
	})

	// AGREGAR TOTAL
	if (haveProducts)
		dataCopy.total = {
			quest: lang.form.summary.orderTotal,
			answer: `${formData?.badge || 'Q'}${totalPrice.toFixed(2)}`,
		}

	// ELIMINAR DATOS PERSONALES
	if (Object.keys(geoReferences.current).length > 0)
		dataCopy = { ...dataCopy, ...geoReferences.current }
	const filterData: FormAnswerItemContainer = reduceAnswers(
		data,
		dataCopy,
		formData?.badge || 'Q',
		lang
	)

	// GUARDAR CITA
	let isDatesPresent: boolean = false
	const dateKeys: string[] = []
	const appointments = Object.keys(filterData)
		.map((formKey: string) => {
			if (formKey.startsWith('date')) {
				isDatesPresent = true
				dateKeys.push(formKey)

				// BUSCAR DOCUMENTO
				const component:
					| BlockComponent
					| undefined = formData?.components.find((component: BlockComponent) =>
					formKey.includes(component.id.toString())
				)

				// AGREGAR DURACIÓN
				// @ts-ignore
				const endDate: Date = new Date(parseDate(filterData[formKey].answer[0]).getTime())
				const startDate: Date = new Date(endDate.getTime())
				endDate.setMinutes(endDate.getMinutes() + (component?.duration || 0))

				// CREAR EVENTO
				const appointment: CustomAppointment = {
					startDate,
					endDate,
					title: formData?.title || 'Formulario sin titulo',
					background: defColors[0],
					id: formData?.id || '',
					email: filterData.personal_email_0
						? filterData.personal_email_0.answer.toString()
						: undefined,
					name: filterData.personal_name_0.answer.toString(),
				}

				// GUARDAR
				if (formData?.title && companyID) return appointment
				else return undefined
			} else return undefined
		})
		.filter(
			(appoint: CustomAppointment | undefined) => appoint !== undefined
		) as CustomAppointment[]

	// ENVIAR
	if (formId && companyID) {
		await saveFormAnswer(companyID, formId, reduceDates(filterData, lang)).then(async () => {
			// ALERTA DE ENVIADOS
			const successAlert = () => {
				window.Alert({
					...lang.form.success,
					type: 'window',
				})
			}

			// ACTUALIZAR STOCK
			if (productIds.length > 0) {
				// ACTUALIZAR
				const stocksReq = productIds.map(async (product: [string, number, string, number]) => {
					if (product[2] === 'ctn') {
						return updateProduct(
							{
								sku: product[0],
								count: product[3] - product[1],
							},
							true,
							companyID
						)
					} else if (product[2] === 'lim') {
						if (product[3] >= product[1])
							return updateProduct(
								{
									sku: product[0],
									count: product[3] - product[1],
								},
								true,
								companyID
							)
					}
				})

				// CAMBIAR PRODUCTOS
				await Promise.all(stocksReq)
			}

			// ENVIAR NOTIFICACIÓN PUSH
			if (formData?.url && formData?.title) {
				const pushData: PushData = {
					url: '',
					title: lang.form.submitSubject,
					message: lang.form.notification
						.replace('{{ name }}', filterData.personal_name_0.answer.toString())
						.replace('{{ form }}', formData?.title),
					form: formData?.url,
					tokens: companyTokens,
				}
				senPushNotification(pushData)
			}

			// GUARDAR EVENTOS
			if (isDatesPresent) {
				if (formData?.title && companyID) {
					await saveEvents(companyID, formId, appointments)
					await changeReservations(dateKeys, companyID, formId)
				}
			}

			// ENVIAR A WHATSAPP
			if (formData?.answersConnection?.methods.includes('whatsapp'))
				await sendAnswersToWhatsapp(
					filterData,
					formData.company.name,
					formData.title,
					formData.components,
					lang,
					formData.answersConnection.whatsapp
				).then((text: string) => {
					// @ts-ignore
					if (windowReference) windowReference.location = `https://api.whatsapp.com/send?${text}`
					successAlert()
				})

			// ENVIAR A EMAIL
			if (formData?.answersConnection?.methods.includes('email')) {
				const emails = [
					formData.answersConnection?.email.toString(),
					filterData.personal_email_0 ? filterData.personal_email_0.answer.toString() : undefined,
				].filter(Boolean) as string[]

				await sendAnswersToEmail(
					filterData,
					formData.company.name,
					formData.title,
					formData.components,
					lang,
					emails
				).then(successAlert)
			}

			// SALIR
			else successAlert()
		})
	}
}
