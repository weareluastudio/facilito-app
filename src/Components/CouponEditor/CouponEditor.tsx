// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './CouponEditor.module.scss'

// MATERIAL
import InputAdornment from '@material-ui/core/InputAdornment'
import Autocomplete from '@material-ui/lab/Autocomplete'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'
import Switch from '@material-ui/core/Switch'

// ICONOS
import FormatListNumbered from '@material-ui/icons/FormatListNumbered'
import FormatListBulleted from '@material-ui/icons/FormatListBulleted'
import LocalOffer from '@material-ui/icons/LocalOffer'

// HOOKS
import { useCompany, useLangCode, useStrings } from 'Hooks/Context'
import { useCompanyProducts } from 'Hooks/Products'
import Chip from '@material-ui/core/Chip'

// PROPIEDADES
interface CouponEditorProps {
	color: string
	defCoupon: Coupon | null
	onChange: (coupon: Coupon) => unknown
}

// TIPOS
const couponTypes: Coupon['type'][] = ['discount', 'multiple', 'product']

const CouponEditor = ({ color, onChange, defCoupon }: CouponEditorProps) => {
	// PRODUCTOS DE EMPRESA
	const [companyProducts, setCompanyProducts] = useState<Product[]>([])

	// CUPÓN
	const [coupon, setCoupon] = useState<Coupon>(
		defCoupon || {
			type: 'discount',
			id: '',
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
	const langCode = useLangCode()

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

	// CAMBIAR VALORES DE MULTIPLES
	const handleMultipleCoupon = (index: number) => (ev: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = ev.target
		setCoupon((prevCoupon: Coupon) => {
			// COPIAR
			const newCoupon = { ...prevCoupon }
			const multiples = newCoupon.multiples || []

			// ASIGNAR
			multiples[index] = Math.min(100, parseInt(value || '0', 10))
			newCoupon.multiples = multiples

			// ACTUALIZAR
			return newCoupon
		})
	}

	// GUARDAR PRODUCTO
	const saveProduct = (_ev: any, product: string | Product | null) => {
		// AGREGAR
		setCoupon((prevCoupon: Coupon) => {
			// AGREGAR
			const newCoupon = { ...prevCoupon }
			if (product && typeof product !== 'string') {
				const products = newCoupon.products || []
				products.push({ sku: product.sku, title: product.title })
				newCoupon.products = products
			}
			return newCoupon
		})
	}

	// BORRAR PRODUCTOS
	const deleteProducts = (index: number) => () => {
		// BORRAR
		setCoupon((prevCoupon: Coupon) => {
			// COPIA
			const newCoupon = { ...prevCoupon }
			newCoupon.products = newCoupon.products?.filter(
				(_product: Partial<Product>, prIndex: number) => prIndex !== index
			)
			return newCoupon
		})
	}

	// OBTENER TODOS LOS PRODUCTOS
	// @ts-ignore
	useCompanyProducts(setCompanyProducts, [{ name: 'product' }], company?.id)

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
						{coupon.type === 'discount'
							? coupon?.percent
							: coupon.type === 'multiple'
							? `${coupon.multiples ? coupon.multiples[0] || 1 : 1}x${
									coupon.multiples ? coupon.multiples[1] || 1 : 1
							  } `
							: coupon?.percent}
						{(coupon.type === 'discount' || coupon.type === 'product') && '% '}
						{lang.components.coupon.percent}
						{coupon.type === 'product' && (langCode === 'es' ? ' de ' : ' of ')}
						{coupon.type === 'product' && (coupon.products ? coupon.products[0]?.title : '')}
					</p>
					<span style={{ background: color }}>{company?.name} ©</span>
				</div>
				<div className={Styles.chips}>
					{(coupon.type === 'multiple' || coupon.type === 'product') &&
						coupon.products &&
						coupon.products.map((product: Partial<Product>, prIndex: number) => (
							<Chip
								key={`product_chip_${prIndex}`}
								label={product.title?.split(' ')[0]}
								onDelete={deleteProducts(prIndex)}
							/>
						))}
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

				{companyProducts.length > 0 && (coupon.type === 'product' || coupon.type === 'multiple') && (
					<div className={Styles.productOptions}>
						<Autocomplete
							freeSolo
							id='product-search'
							options={companyProducts || []}
							getOptionLabel={(option) => (option ? option.title : '')}
							onChange={saveProduct}
							noOptionsText='Sin productos'
							renderInput={(params) => (
								<TextField
									{...params}
									label={lang.components.products.alert.title}
									margin='normal'
									variant='outlined'
									fullWidth
									InputProps={{ ...params.InputProps, type: 'text' }}
								/>
							)}
						/>
					</div>
				)}
				{coupon.type === 'multiple' && (
					<div className={Styles.multipleOptions}>
						<TextField
							id='coupon-items'
							name='items'
							fullWidth
							type='tel'
							inputProps={{ maxLength: 3 }}
							variant='outlined'
							placeholder='2'
							onChange={handleMultipleCoupon(0)}
							value={coupon.multiples ? coupon.multiples[0] || 0 : 0}
							label={lang.components.coupon.form.multiples[0]}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<FormatListBulleted color='primary' />
									</InputAdornment>
								),
							}}
						/>
						<TextField
							id='coupon-factor'
							name='factor'
							fullWidth
							type='tel'
							inputProps={{ maxLength: 3 }}
							variant='outlined'
							onChange={handleMultipleCoupon(1)}
							value={coupon.multiples ? coupon.multiples[1] || 0 : 0}
							placeholder='1'
							label={lang.components.coupon.form.multiples[1]}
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
				{(coupon.type === 'discount' || coupon.type === 'product') && (
					<div className={Styles.discountOptions}>
						<TextField
							id='coupon-per'
							name='percent'
							fullWidth
							type='tel'
							onChange={handleCouponFields}
							inputProps={{ maxLength: 3 }}
							variant='outlined'
							value={coupon.percent || 0}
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
			</div>
		</form>
	)
}

export default CouponEditor
