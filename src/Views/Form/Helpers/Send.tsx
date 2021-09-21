import React from 'react'
import { En } from 'Env/Strings'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import FileCopy from '@material-ui/icons/FileCopy'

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
import { openNewWindow, parseDate, sendMail } from 'Utils/Tools'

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
	haveProducts: boolean,
	checkout?: FormCheckout,
	data?: any
) => {
	if (
		(checkout?.shippingPrices?.length && !data['shippingMethod']?.length) ||
		(haveProducts && !data['payMethod']?.length) ||
		totalPrice < (checkout?.minimumPurchase || 0)
	) {
		window.Alert({
			title: lang.form.notEmpty.title,
			body: lang.form.notEmpty.body
				.replace('{{ badge }}', badge)
				.replace('{{ price }}', (checkout?.minimumPurchase || 0).toString()),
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
		formCompany?.bankAccounts?.forEach((bankAccount: CompanyBankAccount, index: number) => {
			// NOMBRE DE CUENTA
			if (bankAccount?.nameAccount)
				dataCopy[`bank_account_name_${index}`] = {
					answer: bankAccount?.nameAccount,
					quest: `👤 ${lang.newForm.personalOptions.name}`,
				}

			// NÚMERO DE CUENTA
			if (bankAccount?.noAccount)
				dataCopy[`bank_account_number_${index}`] = {
					answer: bankAccount?.noAccount,
					quest: '💸 ' + lang.settings.no_account,
				}

			// TIPO DE CUENTA
			if (bankAccount?.typeAccount)
				dataCopy[`bank_account_type_${index}`] = {
					answer: bankAccount?.typeAccount,
					quest: '✍️ ' + lang.settings.type_account,
				}

			// BANCO
			if (bankAccount?.bank)
				dataCopy[`bank_account_bank_${index}`] = {
					answer: bankAccount?.bank,
					quest: '🏦 ' + lang.settings.bank,
				}
		})
	}

	// ELIMINAR DATOS PERSONALES
	if (Object.keys(geoReferences.current).length > 0)
		dataCopy = { ...dataCopy, ...geoReferences.current }
	const filterData: FormAnswerItemContainer = reduceAnswers(
		data,
		dataCopy,
		formData?.badge.trim() || 'GTQ',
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
				// ALERTA DE ENVIADOS
				const successAlert = () => {
					window.Alert({
						title: lang.form.success.title,
						body: `${lang.form.success.body}.${
							formData?.tracking?.length ? lang.form.successTracking : ''
						}`,
						customElements: formData?.tracking?.length ? (
							<div
								style={{
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'space-between',
									padding: ' 5px 0px 5px 10px',
									background: ' rgba(0,0,0,.1)',
									marginTop: '15px',
									borderRadius: '10px',
								}}>
								<span
									style={{
										display: 'inline-block',
										width: ' 85%',
										whiteSpace: 'nowrap',
										overflow: 'hidden',
										textOverflow: 'ellipsis',
									}}>{`${window.location.origin}/l/${companyURL}/${formURL}/?index=${
									index - 1
								}`}</span>
								<IconButton>
									<FileCopy />
								</IconButton>
							</div>
						) : <></>,
						onConfirm: () => {
							if (formData?.tracking?.length)
								openNewWindow(
									`${window.location.origin}/l/${companyURL}/${formURL}/?index=${index - 1}`
								)
						},
						type: formData?.tracking?.length ? 'confirm' : 'window',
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
						openNewWindow(`https://api.whatsapp.com/send?${text}`)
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
