import React from 'react'
import CardForm from 'Components/CardForm/CardForm'

// HOOKS
import { En } from 'Env/Strings'
import { processPayment } from 'Utils/CardPointe'

// MOSTRAR ALERTA DE PAGO
const paymentAlert = (lang: En, totalPrice: string, companyID?: string) =>
	new Promise((resolve, reject) => {
		// DATOS
		let tmpCardData: CardPointeData | null = null

		// GUARDAR DATOS
		const saveCardData = (data: CardPointeData) => (tmpCardData = data)

		window.Alert({
			...lang.form.cart.alert,
			type: 'confirm',
			onConfirm: () => {
				if (tmpCardData)
					setTimeout(() => {
						window.Alert({ ...lang.form.cart.wait, type: 'window', fixed: true })
						if (tmpCardData && companyID)
							processPayment(tmpCardData, companyID)
								.then(resolve)
								.catch(() => {
									window.Alert({ ...lang.form.cart.error, type: 'error' })
									reject()
								})
					}, 300)
			},
			maxWidth: window.innerWidth <= 700 ? 400 : 650,
			customElements: <CardForm onChange={saveCardData} amount={totalPrice} />,
		})
	})

export default paymentAlert
