// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './FormSummary.module.scss'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// COMPONENTES
import PayMethods from 'Components/ProductSidebar/Components/PayMethods/PayMethods'

// ICONOS
import LocalShippingOutlinedIcon from '@material-ui/icons/LocalShippingOutlined'
import MoneyOff from '@material-ui/icons/MoneyOff'
import Code from '@material-ui/icons/Code'

// MATERIAL
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'

// TOOLS
import { computeCoupon, findCouponsById } from './Helpers/Tools'
import ShippingMethods from 'Components/ProductSidebar/Components/ShippingMethods/ShippingMethods'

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
	// CUPÓN
	const [currentCoupon, setCurrentCoupon] = useState<(Coupon | null)[]>([null])
	const [inputCoupon, setInputCoupon] = useState<Coupon | null>(null)

	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

	// PROPS
	const { totalPrice, setFieldValue, formValues, formData } = props

	// ALERTA DE CUPONES
	const showCouponAlert = () => {
		// VALIDAR CÓDIGO
		let couponCode: string = ''
		const saveCoupon = (ev: React.ChangeEvent<HTMLInputElement>) =>
			(couponCode = ev.target.value.trim().toUpperCase())

		window.Alert({
			...lang.form.summary.couponAlert,
			type: 'confirm',
			onConfirm: () => {
				setTimeout(() => {
					// BUSCAR CUPÓN
					let validCoupon: Coupon | undefined = findCouponsById(
						couponCode,
						formData?.components || []
					)

					// ALERTAS
					if (validCoupon) {
						if (
							props.formData?.components.some(
								(component: BlockComponent) =>
									component.switch_1 &&
									component.coupons?.some(
										(coupon: Coupon) => coupon.id.toUpperCase() === couponCode.toUpperCase()
									)
							)
						)
							window.Alert({
								...lang.form.summary.couponErrorReused,
								onHide: () => setInputCoupon(null),
								type: 'error',
							})
						else setInputCoupon(validCoupon)
					} else
						window.Alert({
							...lang.form.summary.couponError,
							onHide: () => setInputCoupon(null),
							type: 'error',
						})
				}, 300)
			},
			customElements: (
				<TextField
					id='coupon-id'
					name='id'
					type='text'
					fullWidth
					style={{ marginTop: '20px' }}
					inputProps={{ maxLength: 10 }}
					variant='outlined'
					label={lang.components.coupon.form.id}
					placeholder='FRI3NDS'
					onChange={saveCoupon}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<Code color='primary' />
							</InputAdornment>
						),
					}}
				/>
			),
		})
	}

	// PRECIO DE CUPÓN Y TOTAL
	const couponDiscount: number[] = computeCoupon(formValues, currentCoupon, totalPrice)
	const discountTotal = couponDiscount.reduce(
		(discount: number, nextDisc: number) => discount + nextDisc,
		0
	)

	// MOSTRAR CUPÓN INDIVIDUAL
	const shouldCouponAlert: boolean | undefined = formData?.components.every(
		(component: BlockComponent) => {
			if (component.name === 'coupons') {
				return !component.switch_1
			} else return true
		}
	)

	// PROPS DE FORM
	const singleDiscount: number = couponDiscount[0]
	const taxesPrice: number = totalPrice * ((formData?.checkout?.taxesPercentage || 0) / 100)
	const shippingPrice: number = props.formData?.checkout?.shippingPrices?.length
		? +props.formValues['shippingMethod']?.split(' - ')[1].replace(badge, '')
		: 0
	const cardPrice: number =
		props.payMethodValue === lang.form.cart.pay[1]
			? totalPrice * ((formData?.checkout?.cardPercentage || 0) / 100)
			: 0

	// ENVIAR A FORM
	useEffect(() => {
		if (totalPrice === 0) setFieldValue && setFieldValue('total', null)
		else {
			if (setFieldValue) {
				const finalDiscount = (shouldCouponAlert ? singleDiscount : discountTotal) || 0
				setFieldValue(
					'total',
					`${badge} ${(totalPrice - finalDiscount + taxesPrice + cardPrice + shippingPrice).toFixed(
						2
					)}`
				)
				if (currentCoupon[0] && shouldCouponAlert)
					setFieldValue(
						'coupon',
						`${currentCoupon[0].id.toUpperCase()} - ${badge} ${singleDiscount}`
					)
			}
		}
	}, [
		totalPrice,
		shippingPrice,
		taxesPrice,
		cardPrice,
		setFieldValue,
		badge,
		singleDiscount,
		currentCoupon,
		shouldCouponAlert,
		discountTotal,
	])

	// CAMBIAR PRECIO CON VALORES DE FORM
	useEffect(() => {
		// BUSCAR CUPONES EN FORMULARIO
		const formCoupons = Object.keys(formValues)
			.map((id: string) => {
				if (id.startsWith('coupons')) {
					return findCouponsById(formValues[id], formData?.components || [])
				} else return undefined
			})
			.filter((coupon: Coupon | undefined) => coupon !== undefined) as Coupon[]

		// ACTUALIZAR
		if (formCoupons.length > 0) setCurrentCoupon(formCoupons)
	}, [totalPrice, setFieldValue, badge, shouldCouponAlert, formValues, formData])

	if (totalPrice > 0)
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
						<span>
							+ {badge} {totalPrice.toFixed(2)}
						</span>
					</li>
					{!shouldCouponAlert &&
						currentCoupon.map((coupon: Coupon | null, index: number) =>
							coupon ? (
								<li key={`coupon_summary_${index}`}>
									<span onClick={shouldCouponAlert ? showCouponAlert : undefined}>
										{coupon ? coupon.id : lang.form.summary.coupon}
									</span>
									{currentCoupon && (
										<span>
											- {badge} {couponDiscount[index].toFixed(2)}
										</span>
									)}
								</li>
							) : null
						)}

					{formData?.checkout?.taxesPercentage && (
						<li>
							<span>{lang.components.products.checkoutInputs[1]}</span>
							<span>
								+ {badge} {taxesPrice.toFixed(2)}
							</span>
						</li>
					)}

					{props.payMethodValue === lang.form.cart.pay[1] && formData?.checkout?.cardPercentage && (
						<li>
							<span>{lang.components.products.checkoutInputs[2]}</span>
							<span>
								+ {badge} {cardPrice.toFixed(2)}
							</span>
						</li>
					)}

					<li key={`coupon_summary_alert`}>
						<span onClick={showCouponAlert}>
							{inputCoupon ? inputCoupon.id : lang.form.summary.coupon}
						</span>
						{inputCoupon && (
							<span>
								- {badge} {couponDiscount[0].toFixed(2)}
							</span>
						)}
					</li>
				</ul>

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

				<div className={Styles.totalPrice}>
					<span>{lang.form.summary.orderTotal}</span>
					<span>
						{badge}{' '}
						{(totalPrice - discountTotal + cardPrice + taxesPrice + shippingPrice).toFixed(2)}
					</span>
				</div>
			</div>
		)
	else return null
}

export default FormSummary
