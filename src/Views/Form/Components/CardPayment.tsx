import React from 'react'
import CardForm from 'Components/CardForm/CardForm'

// HOOKS
import { En } from 'Env/Strings'
import { processPayment } from 'Utils/CardPointe'
import { makePaymentWithFormData } from 'Utils/Pagalo'

// MOSTRAR ALERTA DE PAGO
const paymentAlert = (reset: () => unknown, lang: En, totalPrice: string, companyID?: string) =>
	new Promise((resolve, reject) => {
		// DATOS
		let tmpCardData: CardPointeData | null = null
		let captchaToken: string | null = null

		// GUARDAR DATOS
		const saveCardData = (data: CardPointeData, reqCaptchaToken: string | null) => {
			tmpCardData = data
			captchaToken = reqCaptchaToken
		}

		window.Alert({
			...lang.form.cart.alert,
			type: 'confirm',
			onHide: () => {
				reset()
			},
			onConfirm: () => {
				if (tmpCardData && captchaToken)
					setTimeout(() => {
						window.Alert({ ...lang.form.cart.wait, type: 'window', fixed: true })
						if (tmpCardData && companyID)
							processPayment(tmpCardData, companyID)
								.then(resolve)
								.catch(() => {
									window.Alert({ ...lang.form.cart.error, type: 'error' })
									reset()
									reject()
								})
						else {
							window.Alert({ ...lang.form.cart.captcha, type: 'error' })
							reset()
						}
					}, 300)
			},
			maxWidth: window.innerWidth <= 700 ? 400 : 650,
			customElements: <CardForm onChange={saveCardData} amount={totalPrice} />,
		})
	})

// MOSTRAR ALERTA DE PAGO GENERAL
export const pagaloPaymentAlert = (
	lang: En,
	data: any,
	badge: string,
	reset: () => unknown,
	endpoint: string
) =>
	new Promise((resolve, reject) => {
		// DATOS
		let tmpCardData: CardPointeData | null = null
		let captchaToken: string | null = null

		// GUARDAR DATOS
		const saveCardData = (data: CardPointeData, reqCaptchaToken: string | null) => {
			tmpCardData = data
			captchaToken = reqCaptchaToken
		}

		window.Alert({
			...lang.form.cart.alert,
			type: 'confirm',
			onHide: () => {
				reset()
			},
			onConfirm: () => {
				setTimeout(() => {
					if (tmpCardData && captchaToken) {
						window.Alert({ ...lang.form.cart.wait, type: 'window', fixed: true })
						if (tmpCardData)
							makePaymentWithFormData(data, badge, tmpCardData, endpoint)
								.then((resp) => {
									if (
										resp?.data?.decision === 'REJECT' ||
										resp?.decision === 'REJECT' ||
										resp?.codigo === 404
									) {
										window.Alert({ ...lang.form.cart.error, type: 'error' })
										reset()
										reject()
									} else resolve(resp)
								})
								.catch(() => {
									window.Alert({ ...lang.form.cart.error, type: 'error' })
									reset()
									reject()
								})
					} else {
						window.Alert({ ...lang.form.cart.captcha, type: 'error' })
						reset()
					}
				}, 300)
			},
			maxWidth: window.innerWidth <= 700 ? 400 : 650,
			customElements: (
				<CardForm onChange={saveCardData} amount={data.total?.replace(badge, '').substr(1)} />
			),
		})
	})

export default paymentAlert
