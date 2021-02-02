// REACT
import React from 'react'

// ESTILOS
import Styles from './FormSummary.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// COMPONENTES
import PayMethods from 'Components/ProductSidebar/Components/PayMethods/PayMethods'

// PROPS
interface FormSummaryProps {
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	productsCounter: number
	totalPrice: number
	cartItems: number
	formData?: Form
}

const FormSummary = (props: FormSummaryProps) => {
	// STRINGS
	const lang = useStrings()

	if (props.totalPrice > 0)
		return (
			<div className={Styles.jagged}>
				<h2>{lang.form.summary.title}</h2>
				<ul>
					<li>
						<span>{lang.form.summary.desc}</span>
						<span>{lang.form.summary.products}</span>
					</li>
					<li>
						<span onClick={props.handleDrawer(true)}>
							{lang.form.summary.items} ({props.cartItems})
						</span>
						<span>{props.productsCounter}</span>
					</li>
				</ul>

				<PayMethods className={Styles.payMethods} />

				<div className={Styles.totalPrice}>
					<span>{lang.form.summary.orderTotal}</span>
					<span>
						{props.formData?.badge}
						{props.totalPrice.toFixed(2)}
					</span>
				</div>
			</div>
		)
	else return null
}

export default FormSummary
