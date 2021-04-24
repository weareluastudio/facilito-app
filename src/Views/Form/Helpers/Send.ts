import { En } from 'Env/Strings'

// UTILS
import {
	changeCouponsCount,
	changeReservations,
	sendAnswersToEmail,
	sendAnswersToWhatsapp,
	senPushNotification,
} from 'Utils/Forms'
import { saveEvents } from 'Utils/Events'
import { saveFormAnswer } from 'Utils/Answers'
import { parseDate, sendMail } from 'Utils/Tools'

// RESPUESTAS
import { reduceAnswers, reduceDates } from './Answers'
import { bulkUpdateProducts } from 'Utils/Products'
import { setGeoRefs } from './Tools'

// COMPONENTES
import paymentAlert, { pagaloPaymentAlert } from '../Components/CardPayment'

// ALERTA DE ERROR
export const verifyMinimum = (
	totalPrice: number,
	lang: En,
	badge: string,
	checkout?: FormCheckout
) => {
	if (checkout?.noEmptyCart && totalPrice < (checkout.minimumPurchase || 0)) {
		window.Alert({
			title: lang.form.notEmpty.title,
			body: lang.form.notEmpty.body
				.replace('{{ badge }}', badge)
				.replace('{{ price }}', (checkout.minimumPurchase || 0).toString()),
			type: 'error',
		})
		return false
	} else return true
}

export const sendForm = async (
	reset: () => unknown,
	data: any,
	lang: En,
	formData: Form | undefined,
	formCompany: Business | undefined,
	defColors: string[],
	companyTokens: string[],
	geoReferences: React.MutableRefObject<FormAnswerItemContainer | {}>,
	companyID?: string,
	formId?: string,
	formURL?: string,
	companyURL?: string
) => {
	// PROCESAR PAGO PARA MAMMAMARIA Y FRANKS
	if (data['payMethod'] === lang.form.cart.pay[1]) {
		if (companyID === 'mammamaria' || companyID === 'frankspizzawestmilford')
			await paymentAlert(reset, lang, data.total.replace(formData?.badge, '').substr(1), companyID)
		else if (companyID === 'elrinconcitony')
			await pagaloPaymentAlert(lang, data, formData?.badge || '', reset, 'authorizePayment')
		// PAGALO
		else await pagaloPaymentAlert(lang, data, formData?.badge || '', reset, 'processPayment')
	}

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

	// PRODUCTOS [sku, count, stockOption: 'inf' | 'lim' | 'ctn', discount, title]
	const productIds: [string, number, string, number, string][] = []
	const dataIDS: string[] = Object.keys(data)

	// REFERENCIA DE WINDOW
	let windowReference: Window | null = null
	let windowReferenceTracking: Window | null = null
	if (formData?.answersConnection?.methods.includes('whatsapp'))
		windowReference = window.open('', '_blank')

	// ARREGLAR PREGUNTAS
	dataIDS.forEach((id: string) => {
		// BUSCAR PREGUNTA
		const compQuest:
			| BlockComponent
			| undefined = formData?.components.find((component: BlockComponent) =>
			id.includes(component.id.toString())
		)

		// PRODUCTOS
		if (id.startsWith('product')) {
			if (typeof data[id] === 'object')
				data[id].forEach((pData: any[]) =>
					productIds.push([pData[4], pData[3], pData[5], pData[6], pData[0]])
				)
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
					: id === 'coupon'
					? lang.components.tooltips.coupon
					: compQuest
					? compQuest?.label
					: '',
		}
	})

	// AGREGAR DATOS BANCARIOS
	if (data['payMethod'] === lang.form.cart.pay[2]) {
		// NOMBRE DE CUENTA
		if (formCompany?.nameAccount)
			dataCopy['bank_account_name_0'] = {
				answer: formCompany?.nameAccount + formData?.lang === 'es' ? ' de cuenta' : ' off account',
				quest: '👤 ' + lang.components.products.shippingLabel,
			}

		// NÚMERO DE CUENTA
		if (formCompany?.no_account)
			dataCopy['bank_account_number_0'] = {
				answer: formCompany?.no_account,
				quest: '💸 ' + lang.settings.no_account,
			}

		// TIPO DE CUENTA
		if (formCompany?.typeAccount)
			dataCopy['bank_account_type_0'] = {
				answer: formCompany?.typeAccount,
				quest: '✍️ ' + lang.settings.type_account,
			}

		// BANCO
		if (formCompany?.bank)
			dataCopy['bank_account_bank_0'] = {
				answer: formCompany?.bank,
				quest: '🏦 ' + lang.settings.bank,
			}
	}

	if (productIds.length > 0) {
		windowReferenceTracking = window.open('', '_blank')
		windowReferenceTracking?.focus()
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
				const dates: Date[] = filterData[formKey].answer as Date[]
				const endDate: Date = new Date(
					parseDate(dates.length === 2 ? dates[1] : dates[0]).getTime()
				)
				const startDate: Date = new Date(parseDate(dates[0]).getTime())

				// ASIGNAR DURACIÓN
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
		await saveFormAnswer(companyID, formId, reduceDates(filterData, lang)).then(
			async (index: number) => {
				if (windowReferenceTracking)
					// @ts-ignore
					windowReferenceTracking.location = `${
						window.location.origin
					}/l/${companyURL}/${formURL}/?index=${index - 1}`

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
					const stocksReq: Partial<Product>[] = productIds
						.map((product: [string, number, string, number, string]) => {
							if (product[2] === 'ctn') {
								return {
									sku: product[0],
									count: product[3] - product[1],
								}
							} else if (product[2] === 'lim') {
								if (product[3] >= product[1]) {
									// CALCULAR DIFERENCIA
									const countDiff: number = product[3] - product[1]

									// AVISO DE STOCK VACIÓ
									if (countDiff === 0 && formCompany)
										sendMail(
											lang.form.submitEmptyStock.content
												.replaceAll('{{ business }}', formCompany.name)
												.replaceAll('{{ sku }}', product[0])
												.replaceAll('{{ product }}', product[4].split(' x ')[1]),
											lang.form.submitEmptyStock.subject,
											formCompany.users
										)

									// ACTUALIZAR PRODUCTO
									return {
										sku: product[0],
										count: countDiff,
									}
								} else return false
							} else return false
						})
						.filter(Boolean) as Partial<Product>[]

					// CAMBIAR PRODUCTOS
					bulkUpdateProducts(stocksReq, companyID)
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

				// GUARDAR CUPONES
				if (Object.keys(filterData).some((key: string) => key.startsWith('coupon')))
					await changeCouponsCount(
						[
							filterData.coupon?.answer.toString().split(' - ')[0],
							...Object.keys(filterData)
								.filter((key: string) => key.startsWith('coupon'))
								.map((key: string) => filterData[key]?.answer.toString()),
						].filter(Boolean),
						companyID,
						formId
					)

				// ENVIAR A WHATSAPP
				if (formCompany && formData?.answersConnection?.methods.includes('whatsapp'))
					await sendAnswersToWhatsapp(
						filterData,
						formCompany.name,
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
				if (formCompany && formData?.answersConnection?.methods.includes('email')) {
					const emails = [
						formData.answersConnection?.email.toString(),
						filterData.personal_email_0 ? filterData.personal_email_0.answer.toString() : undefined,
					].filter(Boolean) as string[]

					await sendAnswersToEmail(
						filterData,
						formCompany.name,
						formData.title,
						formData.components,
						lang,
						emails
					).then(successAlert)
				}

				// SALIR
				else successAlert()
			}
		)
	}
}
