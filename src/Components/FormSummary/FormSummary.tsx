// REACT
import React, { useState, memo } from 'react'

// ESTILOS
import Styles from './FormSummary.module.scss'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'
import { useSendTotalPrice } from './Hooks/Price'
import { useFormCoupons } from './Hooks/Coupons'

// COMPONENTES
import ShippingMethods from 'Components/ProductSidebar/Components/ShippingMethods/ShippingMethods'
import PayMethods from 'Components/ProductSidebar/Components/PayMethods/PayMethods'
import { showCouponAlert } from './Components/Coupon'

// ICONOS
import LocalShippingOutlinedIcon from '@material-ui/icons/LocalShippingOutlined'
import MoneyOff from '@material-ui/icons/MoneyOff'

// TOOLS
import { computeCoupon } from './Helpers/Tools'

// PROPS
interface FormSummaryProps {
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	setFieldValue: (name: string, value: string | null | number) => unknown
	shippingMethodValue: any
	payMethodValue: any
	companyPermissions?: BusinessPermissions
	totalPrice: number
	cartItems: number
	formData?: Form
	formValues: any
}

const FormSummary = (props: FormSummaryProps) => {
	// CUPONES DE SELECTS
	const [currentCoupon, setCurrentCoupon] = useState<(Coupon | null)[]>([null])

	// CUPONES DE INPUT
	const [inputCoupon, setInputCoupon] = useState<Coupon | null>(null)

	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

	// PROPS
	const { totalPrice, setFieldValue, formValues, formData } = props

	// PRECIO DE LOS IMPUESTOS
	const taxesPrice: number = totalPrice * ((formData?.checkout?.taxesPercentage || 0) / 100)

	// PRECIO DEL ENVÍO
	const shippingPrice: number = props.formData?.checkout?.shippingPrices?.length
		? +(props.formValues['shippingMethod']
				? props.formValues['shippingMethod'].split(' - ')[1].replace(badge, '')
				: '0')
		: 0

	// PRECIO DE LA TARJETA
	const cardPrice: number =
		props.payMethodValue === lang.form.cart.pay[1]
			? totalPrice * ((formData?.checkout?.cardPercentage || 0) / 100)
			: 0

	// PRECIO DE CUPÓN Y TOTAL
	const couponDiscount: number[] = computeCoupon(
		formValues,
		[...currentCoupon, inputCoupon],
		totalPrice + cardPrice + taxesPrice
	)

	// CALCULAR TOTAL DE DESCUENTO
	const discountTotal: number = couponDiscount.reduce(
		(discount: number, nextDisc: number) => discount + nextDisc,
		0
	)

	// STRING DE TOTAL
	const totalText: string = `${badge} ${(
		totalPrice -
		discountTotal +
		taxesPrice +
		cardPrice +
		shippingPrice
	).toFixed(2)}`

	// ALERTA DE CUPONES
	const showCouponAlertEv = () => showCouponAlert(lang, setInputCoupon, setFieldValue, formData)

	// ENVIAR TOTAL A FORM
	useSendTotalPrice(
		setFieldValue,
		badge,
		totalPrice,
		discountTotal,
		taxesPrice,
		cardPrice,
		shippingPrice
	)

	// ASIGNAR CUPONES QUE VIENEN DE SELECTS
	useFormCoupons(setCurrentCoupon, formValues, formData)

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
				{formData?.checkout?.taxesPercentage !== 0 && (
					<li>
						<span>{lang.components.products.checkoutInputs[1]}</span>
						<span>
							+ {badge} {taxesPrice.toFixed(2)}
						</span>
					</li>
				)}

				{/* PRECIO DE TARJETA */}
				{props.payMethodValue === lang.form.cart.pay[1] &&
					formData?.checkout?.cardPercentage !== 0 && (
						<li>
							<span>{lang.components.products.checkoutInputs[2]}</span>
							<span>
								+ {badge} {cardPrice.toFixed(2)}
							</span>
						</li>
					)}

				{/* PRECIO DE DELIVERY */}
				{formData?.checkout?.shippingPrices?.length !== 0 && props.shippingMethodValue && (
					<li>
						<span>{props.shippingMethodValue?.split(' - ')[0]}</span>
						<span>+ {props.shippingMethodValue?.split(' - ')[1]}</span>
					</li>
				)}

				{/* LISTA DE CUPONES */}
				{currentCoupon.map((coupon: Coupon | null, index: number) =>
					coupon ? (
						<li key={`coupon_summary_${index}`}>
							<span>{coupon ? coupon.id : lang.form.summary.coupon}</span>
							{currentCoupon && (
								<span>
									- {badge} {couponDiscount[index].toFixed(2)}
								</span>
							)}
						</li>
					) : null
				)}

				{/* INPUT DE CUPÓN */}
				<li>
					<span onClick={showCouponAlertEv}>
						{inputCoupon ? inputCoupon.id : lang.form.summary.coupon}
					</span>
					{inputCoupon && (
						<span>
							- {badge} {couponDiscount[couponDiscount.length - 1].toFixed(2)}
						</span>
					)}
				</li>
			</ul>

			{/* MÉTODOS DE ENVÍO Y PAGO */}
			<div className={Styles.checkSettings}>
				{formData?.checkout?.shippingPrices?.length !== 0 && (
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
					companyPermissions={props.companyPermissions}
				/>
			</div>

			{/* MENSAJES DE IMPUESTO/ENVÍO NO INCLUIDOS */}
			<div className={Styles.taxes}>
				{formData?.checkout?.taxesNotIncluded && (
					<p>
						<MoneyOff /> {lang.components.products.checkoutOptions[3]}
					</p>
				)}
				{formData?.checkout?.shippingNotIncluded && (
					<p>
						<LocalShippingOutlinedIcon /> {lang.components.products.checkoutOptions[4]}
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
