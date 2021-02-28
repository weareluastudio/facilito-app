// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// ICONOS
import Close from '@material-ui/icons/Close'
import Add from '@material-ui/icons/Add'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'

// HOOKS
import { useTheme } from '@material-ui/core/styles'
import { useStrings } from 'Hooks/Context'

// COMPONENTES
import CouponEditor from 'Components/CouponEditor/CouponEditor'

const Coupon = (props: FormContainerProps) => {
	// LISTA DE CUPONES
	const [coupons, setCoupons] = useState<(Coupon | null)[]>(
		props.coupons ? [...props.coupons, null] : [null]
	)

	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// ABRIR CUPÓN
	const openCoupon = (enableOpen: boolean, defCouponIndex?: number) => () => {
		if (enableOpen) {
			// DEF COUPON
			const defCoupon = defCouponIndex !== undefined ? coupons[defCouponIndex] : null

			// CUPÓN Y GUARDAR CUPÓN
			let coupon: Coupon | undefined
			const saveNewCoupon = (newCoupon: Coupon) => (coupon = newCoupon)

			// ALERTA
			window.Alert({
				...lang.components.coupon.alert,
				type: 'confirm',
				maxWidth: 600,
				onHide: () => window.hideAlert(),
				onConfirm: () =>
					setCoupons((prevCoupons: (Coupon | null)[]) => {
						// COPIAR
						const tmpCoupons = [...prevCoupons]

						// AGREGAR O ACTUALIZAR
						if (coupon) {
							if (defCouponIndex === undefined) tmpCoupons.unshift(coupon)
							else tmpCoupons[defCouponIndex] = coupon
						}

						// ACTUALIZAR
						saveCoupons(tmpCoupons)
						return tmpCoupons
					}),
				customElements: (
					<CouponEditor
						defCoupon={defCoupon}
						color={theme.palette.primary.main}
						onChange={saveNewCoupon}
					/>
				),
			})
		}
	}

	// GUARDAR LISTA DE CUPONES
	const saveCoupons = (currentCoupons: (Coupon | null)[]) =>
		props.onChange &&
		props.onChange(
			'coupons',
			currentCoupons.filter((coupon: Coupon | null) => coupon !== null) as Coupon[]
		)

	// BORRAR CUPÓN
	const deleteCoupon = (index: number) => () => {
		setCoupons((prevCoupons: (Coupon | null)[]) => {
			// BORRAR
			const tmpCoupons = [...prevCoupons].filter(
				(_coupon: Coupon | null, cIndex: number) => cIndex !== index
			)

			// ACTUALIZAR
			saveCoupons(tmpCoupons)
			return tmpCoupons
		})
	}

	return (
		<>
			<div
				className={Styles.sliderContainer}
				style={props.preview ? { marginBottom: '25px' } : undefined}>
				<div className={Styles.slider}>
					{coupons.map((coupon: Coupon | null, key: number) => {
						return (
							<div
								className={Styles.product}
								key={`coupon_${props.id}_${key}`}
								onClick={openCoupon(coupon === null)}>
								{coupon && (
									<IconButton onClick={deleteCoupon(key)} className={Styles.productClose}>
										<Close />
									</IconButton>
								)}
								{coupon ? (
									<div className={Styles.productContentOpt} onClick={openCoupon(true, key)}>
										<p>{coupon.id}</p>
										<span>
											{(coupon.type === 'discount' || coupon.type === 'product') &&
												`${coupon.percent}% ${
													coupon.type === 'discount'
														? lang.components.coupon.preview
														: lang.components.coupon.previewProducts
												}`}
											{coupon.type === 'multiple' &&
												`${coupon.multiples ? coupon.multiples[0] : 0}x${
													coupon.multiples ? coupon.multiples[1] : 0
												} ${lang.components.coupon.percent}`}
										</span>
									</div>
								) : (
									<Add />
								)}
							</div>
						)
					})}
				</div>
			</div>
		</>
	)
}

export default Coupon
