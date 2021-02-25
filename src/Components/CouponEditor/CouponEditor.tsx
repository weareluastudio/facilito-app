// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './CouponEditor.module.scss'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import InputAdornment from '@material-ui/core/InputAdornment'
import TextField from '@material-ui/core/TextField'
import Switch from '@material-ui/core/Switch'

// ICONOS
import FormatListNumbered from '@material-ui/icons/FormatListNumbered'
import LocalOffer from '@material-ui/icons/LocalOffer'
import Code from '@material-ui/icons/Code'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// PROPIEDADES
interface CouponEditorProps {
	color: string
	defCoupon: Coupon | null
	onChange: (coupon: Coupon) => unknown
}

const CouponEditor = ({ color, onChange, defCoupon }: CouponEditorProps) => {
	// CUPÓN
	const [coupon, setCoupon] = useState<Coupon>(
		defCoupon || {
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

	return (
		<div className={Styles.container}>
			<div>
				<h2>{coupon?.id}</h2>
				<p>
					{coupon?.percent}
					{lang.components.coupon.percent}
				</p>
				<span style={{ background: color }}>{company?.name} ©</span>
			</div>
			<form>
				<TextField
					id='coupon-id'
					name='id'
					type='text'
					inputProps={{ maxLength: 10 }}
					variant='outlined'
					label={lang.components.coupon.form.id}
					placeholder='FRI3NDS'
					value={coupon.id}
					onChange={handleCouponFields}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<Code color='primary' />
							</InputAdornment>
						),
					}}
				/>
				<div className={Styles.counter}>
					<TextField
						id='coupon-per'
						name='percent'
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
					<TextField
						id='coupon-count'
						name='count'
						type='tel'
						variant='outlined'
						value={coupon.count}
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
				<FormControlLabel
					value='enable'
					control={<Switch checked={coupon.enable} onChange={handleEnable} color='primary' />}
					label={lang.components.coupon.form.enable}
					labelPlacement='start'
				/>
			</form>
		</div>
	)
}

export default CouponEditor
