// TYPES
import { En } from 'Env/Strings'
import React from 'react'

// TOOLS
import { findCouponsById } from '../Helpers/Tools'

// MATERIAL
import InputAdornment from '@material-ui/core/InputAdornment'
import TextField from '@material-ui/core/TextField'

// ICONOS
import Code from '@material-ui/icons/Code'

export const showCouponAlert = (
	lang: En,
	setInputCoupon: React.Dispatch<React.SetStateAction<Coupon | null>>,
	setFieldValue: (name: string, value: string | null) => unknown,
	formData?: Form
) => {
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
					// VERIFICAR SI NO SE HA USADO UN CUPÓN ANTES
					if (
						formData?.components.some(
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
					// AGREGAR CUPÓN
					else {
						setInputCoupon(validCoupon)
						setFieldValue('coupon', validCoupon.id.toUpperCase())
					}
				}

				// EL CÓDIGO DEL CÚPON NO ES VALIDO
				else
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
