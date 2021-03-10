// REACT
import React, { memo } from 'react'

// ESTILOS
import Styles from './FormSummary.module.scss'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'
import { useSendTotalPrice } from './Hooks/Price'

// COMPONENTES
import ShippingMethods from 'Components/ProductSidebar/Components/ShippingMethods/ShippingMethods'
import PayMethods from 'Components/ProductSidebar/Components/PayMethods/PayMethods'

// ICONOS
import LocalShippingOutlinedIcon from '@material-ui/icons/LocalShippingOutlined'
import MoneyOff from '@material-ui/icons/MoneyOff'

// PROPS
interface FormSummaryProps {
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	setFieldValue: (name: string, value: string | null) => unknown
	shippingMethodValue: any
	payMethodValue: any
	totalPrice: number
	cartItems: number
	formData?: Form
	formValues: any
}

const FormSummary = (props: FormSummaryProps) => {
	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

	// PROPS
	const { totalPrice, setFieldValue, formData } = props

	// PRECIO DE LOS IMPUESTOS
	const taxesPrice: number = totalPrice * ((formData?.checkout?.taxesPercentage || 0) / 100)

	// PRECIO DEL ENVÍO
	const shippingPrice: number = props.formData?.checkout?.shippingPrices?.length
		? +props.formValues['shippingMethod']?.split(' - ')[1].replace(badge, '')
		: 0

	// PRECIO DE LA TARJETA
	const cardPrice: number =
		props.payMethodValue === lang.form.cart.pay[1]
			? totalPrice * ((formData?.checkout?.cardPercentage || 0) / 100)
			: 0

	// STRING DE TOTAL
	const totalText: string = `${badge} ${(
		totalPrice +
		taxesPrice +
		cardPrice +
		shippingPrice
	).toFixed(2)}`

	// ENVIAR TOTAL A FORM
	useSendTotalPrice(setFieldValue, totalPrice, totalText)

	return (
		<div className={Styles.jagged}>
			<h2>{lang.form.summary.title}</h2>
			<ul>
				{/* TÍTULOS */}
				<li>
					<span>{lang.form.summary.desc}</span>
					<span>{lang.form.summary.products}</span>
				</li>

				{/* ITEMS DE CARRITO */}
				<li>
					<span onClick={props.handleDrawer(true)}>
						{lang.form.summary.items} ({props.cartItems})
					</span>
					<span>
						+ {badge} {totalPrice.toFixed(2)}
					</span>
				</li>

				{/* PRECIO DE IMPUESTOS */}
				{formData?.checkout?.taxesPercentage && (
					<li>
						<span>{lang.components.products.checkoutInputs[1]}</span>
						<span>
							+ {badge} {taxesPrice.toFixed(2)}
						</span>
					</li>
				)}

				{/* PRECIO DE TARJETA */}
				{props.payMethodValue === lang.form.cart.pay[1] && formData?.checkout?.cardPercentage && (
					<li>
						<span>{lang.components.products.checkoutInputs[2]}</span>
						<span>
							+ {badge} {cardPrice.toFixed(2)}
						</span>
					</li>
				)}
			</ul>

			{/* MÉTODOS DE ENVÍO Y PAGO */}
			<div className={Styles.checkSettings}>
				{formData?.checkout?.shippingPrices?.length && (
					<ShippingMethods
						className={Styles.shippingMethods}
						value={props.shippingMethodValue}
						setFieldValue={setFieldValue}
						shippingPrices={formData?.checkout?.shippingPrices}
					/>
				)}

				<PayMethods
					value={props.payMethodValue}
					setFieldValue={setFieldValue}
					className={Styles.payMethods}
				/>
			</div>

			{/* MENSAJES DE IMPUESTO/ENVÍO NO INCLUIDOS */}
			<div className={Styles.taxes}>
				{formData?.checkout?.taxesNotIncluded && (
					<p>
						<MoneyOff /> {lang.components.products.checkoutOptions[1]}
					</p>
				)}
				{formData?.checkout?.shippingNotIncluded && (
					<p>
						<LocalShippingOutlinedIcon /> {lang.components.products.checkoutOptions[2]}
					</p>
				)}
			</div>

			{/* PRECIO TOTAL */}
			<div className={Styles.totalPrice}>
				<span>{lang.form.summary.orderTotal}</span>
				<span>{totalText}</span>
			</div>
		</div>
	)
}

export default memo(FormSummary)
