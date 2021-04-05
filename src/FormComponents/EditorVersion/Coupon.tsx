// REACT
import React, { useContext, useEffect, useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// ICONOS
import Close from '@material-ui/icons/Close'
import Add from '@material-ui/icons/Add'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import IconButton from '@material-ui/core/IconButton'
import Tooltip from '@material-ui/core/Tooltip'
import Switch from '@material-ui/core/Switch'
import Input from '@material-ui/core/Input'

// HOOKS
import { useTheme } from '@material-ui/core/styles'
import { useStrings } from 'Hooks/Context'

// COMPONENTES
import CouponEditor from 'Components/CouponEditor/CouponEditor'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

const Coupon = () => {
	// PROPS
	const props = useContext(FormContext)

	// LISTA DE CUPONES
	const [coupons, setCoupons] = useState<(Coupon | null)[]>(
		props.coupons ? [...props.coupons, null] : [null]
	)

	// SWITCH DE MOSTRAR
	const [showCouponSwitch, setShowCouponSwitch] = useState<boolean>(
		props.switch_1 === undefined ? true : props.switch_1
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
							if (coupon.id === '') coupon.id = 'MYCOUPON'
							if (coupon.type === 'discount' && coupon.percent === undefined) coupon.percent = 0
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

	// GUARDAR SWITCH
	const handleSwitch = (_ev: React.ChangeEvent<{}>, checked: boolean) =>
		setShowCouponSwitch(checked)

	// ENVIAR ESTADO DE SWITCH
	const { onChange } = props
	useEffect(() => {
		onChange && onChange('switch_1', showCouponSwitch)
	}, [onChange, showCouponSwitch])

	return (
		<>
			<Input
				placeholder={lang.components.placeholder.coupon}
				required
				defaultValue={props.label}
				className={`${Styles.label} ${props.preview && Styles.labelPreview}`}
				id={`${props.name}_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
				onChange={props.onWrite && props.onWrite('label')}
			/>
			{props.required && props.preview && <span className={Styles.requiredSpan}>＊</span>}
			<input
				required
				onChange={props.onWrite && props.onWrite('helper')}
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={lang.components.helper}
				defaultValue={props.helper}
				id={`${props.name}_helper_${props.id}`}
			/>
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
											{coupon.type === 'discount' &&
												`${coupon.percent}% ${lang.components.coupon.preview}`}
											{coupon.type === 'promo' &&
												`${coupon.factors ? coupon.factors[0] : 0}x${
													coupon.factors ? coupon.factors[1] : 0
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
			<Tooltip title={lang.components.coupon.showCoupons} placement='top' arrow>
				<FormControlLabel
					className={`${Styles.requestGeo} ${Styles.showCoupon} ${
						props.preview ? Styles.requestGeoPreview : ''
					}`}
					value='start'
					onChange={handleSwitch}
					style={props.active ? undefined : { display: 'none' }}
					control={<Switch checked={showCouponSwitch} color='primary' />}
					label={lang.components.coupon.showCoupons}
					labelPlacement='start'
				/>
			</Tooltip>
		</>
	)
}

export default Coupon
