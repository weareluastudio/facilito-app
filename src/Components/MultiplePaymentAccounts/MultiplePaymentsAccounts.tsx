// REACT
import React from 'react'

// COMPONENTES
import PaymentAccount from './Components/PaymentAccount'

// MATERIAL
import Button from '@material-ui/core/Button'

// COMPONENTES
import CardForm from 'Components/CardForm/CardForm'

// HOOK
import { useStrings } from 'Hooks/Context'

// PROPIEDADES
interface MultiplePaymentsAccountProps {
	styles: { [id: string]: string }
	paymentAccounts?: CompanyPaymentAccount[]
	setBusinessPaymentAccounts: React.Dispatch<React.SetStateAction<Business>>
}

const MultiplePaymentsAccounts: React.FC<MultiplePaymentsAccountProps> = (
	props: MultiplePaymentsAccountProps
) => {
	// STRINGS
	const lang = useStrings()

	// HACER CUENTA PRINCIPAL
	const setMainAccount = (index: number) => () => {
		props.setBusinessPaymentAccounts((prevCompany: Business) => {
			// COPIA
			const tmpBusiness = { ...prevCompany }
			const paymentAccounts = tmpBusiness.paymentAccounts || []

			// AGREGAR
			tmpBusiness.paymentAccounts = paymentAccounts.map(
				(paymentAccount: CompanyPaymentAccount, pIndex: number) => ({
					...paymentAccount,
					main: pIndex === index,
				})
			)

			// ACTUALIZAR
			return tmpBusiness
		})
	}

	// AGREGAR CUENTA
	const addAccount = () => {
		// AGREGAR
		let tmpCard: CardPointeData | null = null
		const onChangeCardForm = (card: CardPointeData) => (tmpCard = card)

		// PAGO
		window.Alert({
			title: 'Pago con tarjeta',
			body: '',
			onConfirm: () =>
				props.setBusinessPaymentAccounts((prevCompany: Business) => {
					// COPIA
					const tmpBusiness = { ...prevCompany }
					const paymentAccounts = tmpBusiness.paymentAccounts || []

					// AGREGAR
					if (tmpCard) paymentAccounts.push({ ...tmpCard, main: paymentAccounts.length === 0 })
					tmpBusiness.paymentAccounts = paymentAccounts

					// ACTUALIZAR
					return tmpBusiness
				}),
			customElements: <CardForm amount='0' onChange={onChangeCardForm} />,
			maxWidth: window.innerWidth <= 700 ? 400 : 650,
			type: 'confirm',
		})
	}

	// REMOVER CUENTA
	const removeAccount = (index: number) => () =>
		props.setBusinessPaymentAccounts((prevBusiness: Business) => {
			// COPIAR
			const tmpList = { ...prevBusiness }
			const paymentAccounts = tmpList.paymentAccounts || []

			// AGREGAR O REMOVER
			tmpList.paymentAccounts = paymentAccounts.filter(
				(_paymentAccount: CardPointeData, pIndex: number) => pIndex !== index
			)

			// ACTUALIZAR
			return tmpList
		})

	return (
		<div style={{ width: '100%' }}>
			<section className={`${props.styles.cont_bancaria} ${props.styles.cont_bancaria_header}`}>
				<h1>Información de pago</h1>
				<div className={props.styles.cont_bancaria_btns}>
					<Button variant='contained' color='primary' onClick={addAccount}>
						{lang.business.addAccount}
					</Button>
				</div>
			</section>
			{props.paymentAccounts &&
				props.paymentAccounts.map((paymentAccount: CompanyPaymentAccount, index: number) => (
					<PaymentAccount
						index={index}
						styles={props.styles}
						key={`paymentAccount_${index}`}
						accountValues={paymentAccount}
						removeAccount={removeAccount}
						setMainAccount={setMainAccount}
					/>
				))}
		</div>
	)
}

export default MultiplePaymentsAccounts
