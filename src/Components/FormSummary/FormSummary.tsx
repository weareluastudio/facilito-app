// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './FormSummary.module.scss'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// COMPONENTES
import PayMethods from 'Components/ProductSidebar/Components/PayMethods/PayMethods'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'
import Code from '@material-ui/icons/Code'

// MATERIAL
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'

// PROPS
interface FormSummaryProps {
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	setFieldValue: (name: string, value: string | null) => unknown
	payMethodValue: any
	totalPrice: number
	cartItems: number
	formData?: Form
}

const FormSummary = (props: FormSummaryProps) => {
	// CUPÓN
	const [currentCoupon, setCurrentCoupon] = useState<Coupon | null>(null)

	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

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
					let validCoupon: Coupon | undefined
					props.formData?.components.forEach((component: BlockComponent) => {
						component.coupons?.forEach((coupon: Coupon) => {
							if (coupon.id.toUpperCase() === couponCode && coupon.enable && coupon.count > 0)
								validCoupon = coupon
						})
					})

					// ALERTAS
					if (validCoupon)
						window.Alert({
							...lang.form.summary.couponSuccess,
							type: 'confirm',
							onHide: () => {
								if (validCoupon) setCurrentCoupon(validCoupon)
							},
							cancelBtn: <></>,
						})
					else
						window.Alert({
							...lang.form.summary.couponError,
							onHide: () => setCurrentCoupon(null),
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

	// PRECIO DE CUPÓN
	const couponDiscount = props.totalPrice * ((currentCoupon?.percent || 0) / 100)

	// ENVIAR PRECIO TOTAL
	const { totalPrice, setFieldValue } = props
	useEffect(() => {
		if (totalPrice === 0) setFieldValue && setFieldValue('total', null)
		else {
			if (setFieldValue) {
				setFieldValue('total', `${badge} ${(totalPrice - couponDiscount).toFixed(2)}`)
				if (currentCoupon)
					setFieldValue('coupon', `${currentCoupon.id} - ${currentCoupon.percent}%`)
			}
		}
	}, [totalPrice, setFieldValue, badge, couponDiscount, currentCoupon])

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
					<li>
						<span onClick={showCouponAlert}>
							{currentCoupon ? currentCoupon.id : lang.form.summary.coupon}
						</span>
						{currentCoupon && (
							<span>
								- {badge} {couponDiscount.toFixed(2)}
							</span>
						)}
					</li>
				</ul>

				<PayMethods
					value={props.payMethodValue}
					setFieldValue={props.setFieldValue}
					className={Styles.payMethods}
				/>

				{props.formData?.checkout?.showTaxes && (
					<p>
						<InfoOutlined />
						{lang.form.summary.taxes}
					</p>
				)}

				<div className={Styles.totalPrice}>
					<span>{lang.form.summary.orderTotal}</span>
					<span>
						{badge} {(totalPrice - couponDiscount).toFixed(2)}
					</span>
				</div>
			</div>
		)
	else return null
}

export default FormSummary
