// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './CouponEditor.module.scss'

// MATERIAL
import InputAdornment from '@material-ui/core/InputAdornment'
import TextField from '@material-ui/core/TextField'
import Switch from '@material-ui/core/Switch'

// ICONOS
import FormatListNumbered from '@material-ui/icons/FormatListNumbered'
import LocalOffer from '@material-ui/icons/LocalOffer'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import Select from '@material-ui/core/Select'
import MenuItem from '@material-ui/core/MenuItem'

// PROPIEDADES
interface CouponEditorProps {
	color: string
	defCoupon: Coupon | null
	onChange: (coupon: Coupon) => unknown
}

// TIPOS
const couponTypes: Coupon['type'][] = ['discount', 'multiple', 'product']

const CouponEditor = ({ color, onChange, defCoupon }: CouponEditorProps) => {
	// TIPO DE CUPÓN

	// CUPÓN
	const [coupon, setCoupon] = useState<Coupon>(
		defCoupon || {
			type: 'discount',
			id: '',
			percent: 0,
			count: 0,
			enable: true,
		}
	)

	// AGREGAR A CUPÓN
	const handleCouponFields = (ev: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = ev.target
		setCoupon((prevCoupon: Coupon) => ({
			...prevCoupon,
			[name]:
				name === 'percent'
					? Math.min(100, parseInt(value || '0', 10))
					: name === 'count'
					? parseInt(value || '0', 10)
					: value,
		}))
	}

	// CAMBIAR ESTADO DE HABILITADO
	const handleEnable = (_ev: React.ChangeEvent, checked: boolean) =>
		setCoupon((prevCoupon: Coupon) => ({ ...prevCoupon, enable: checked }))

	// STRINGS
	const lang = useStrings()

	// COMPANY
	const company = useCompany()

	// ENVIAR
	useEffect(() => {
		onChange(coupon)
	}, [onChange, coupon])

	// CAMBIAR TIPO DE CUPÓN
	const handleCouponType = (ev: React.ChangeEvent<{ name?: string; value: unknown }>) => {
		const value = ev.target.value as Coupon['type']
		setCoupon((prevCoupon: Coupon) => ({ ...prevCoupon, type: value }))
	}

	return (
		<form className={Styles.container}>
			<div
				className={Styles.preview}
				style={{
					opacity: coupon.enable ? '1' : '0.6',
				}}>
				<div>
					<input
						id='coupon-id'
						name='id'
						type='text'
						maxLength={10}
						style={{
							pointerEvents: coupon.enable ? 'all' : 'none',
						}}
						placeholder={lang.components.coupon.discLabel}
						value={coupon.id}
						onChange={handleCouponFields}
					/>
					<p>
						{coupon?.percent}
						{lang.components.coupon.percent}
					</p>
					<span style={{ background: color }}>{company?.name} ©</span>
				</div>
				<div className={Styles.settings}>
					<Switch
						className={Styles.enableSwitch}
						checked={coupon.enable}
						onChange={handleEnable}
						color='primary'
					/>
				</div>
			</div>
			<div className={Styles.data}>
				<div className={Styles.count}>
					<FormControl>
						<InputLabel shrink id='coupon-type-select-placeholder-label-label'>
							{lang.components.coupon.typeLabel}
						</InputLabel>
						<Select
							fullWidth
							labelId='coupon-type-select-placeholder-label-label'
							id='coupon-type-select-placeholder-label'
							value={coupon.type}
							onChange={handleCouponType}>
							{lang.components.coupon.typeOptions.map((option: string, key: number) => (
								<MenuItem key={`coupon_type_${key}`} value={couponTypes[key]}>
									{option}
								</MenuItem>
							))}
						</Select>
					</FormControl>
					<TextField
						id='coupon-count'
						name='count'
						type='tel'
						variant='outlined'
						value={coupon.count}
						className={Styles.couponCount}
						onChange={handleCouponFields}
						placeholder='0'
						label={lang.components.coupon.form.count}
						InputProps={{
							startAdornment: (
								<InputAdornment position='start'>
									<FormatListNumbered color='primary' />
								</InputAdornment>
							),
						}}
					/>
				</div>
				{coupon.type === 'discount' && (
					<div className={Styles.discountOptions}>
						<TextField
							id='coupon-per'
							name='percent'
							fullWidth
							type='tel'
							onChange={handleCouponFields}
							inputProps={{ maxLength: 3 }}
							variant='outlined'
							value={coupon.percent}
							placeholder='50'
							label={lang.components.coupon.form.percent}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<LocalOffer color='primary' />
									</InputAdornment>
								),
							}}
						/>
					</div>
				)}
				{coupon.type === 'multiple' && <div className={Styles.multipleOptions}></div>}
			</div>
		</form>
	)
}

export default CouponEditor
