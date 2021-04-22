// REACT
import React, { useState, MouseEvent, ChangeEvent, useCallback, useContext } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import InputAdornment from '@material-ui/core/InputAdornment'
import Skeleton from '@material-ui/lab/Skeleton/Skeleton'
import Autocomplete from '@material-ui/lab/Autocomplete'
import FormControl from '@material-ui/core/FormControl'
import IconButton from '@material-ui/core/IconButton'
import InputLabel from '@material-ui/core/InputLabel'
import TextField from '@material-ui/core/TextField'
import FormGroup from '@material-ui/core/FormGroup'
import MenuItem from '@material-ui/core/MenuItem'
import Checkbox from '@material-ui/core/Checkbox'
import Tooltip from '@material-ui/core/Tooltip'
import Select from '@material-ui/core/Select'
import Button from '@material-ui/core/Button'
import Input from '@material-ui/core/Input'
import Menu from '@material-ui/core/Menu'

// STRINGS
import { useCompany, useStrings, useBadge } from 'Hooks/Context'

// ICONOS
import SettingsOutlined from '@material-ui/icons/SettingsOutlined'
import CreditCard from '@material-ui/icons/CreditCard'
import Motorcycle from '@material-ui/icons/Motorcycle'
import MoneyOff from '@material-ui/icons/MoneyOff'
import Search from '@material-ui/icons/Search'
import Close from '@material-ui/icons/Close'
import Add from '@material-ui/icons/Add'

// UTILS
import { useCompanyProducts } from 'Hooks/Products'

// COMPONENTES
import ShippingMethods from 'Components/ShippingMethods/ShippingMethods'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

const ProductSlider: React.FC = () => {
	// STRINGS
	const lang = useStrings()
	const company = useCompany()
	const badge = useBadge()

	// CONTEXTO
	const props = useContext(FormContext)

	// PRODUCTOS
	const [companyProducts, setCompanyProducts] = useState<Product[] | null>([])
	const [productsList, setProductList] = useState<string[]>(
		props.products ? [...props.products] : ['']
	)

	// CATEGORÍAS
	const [selectedCategory, setSelectedCategory] = useState<string>('')

	// MENU DE BÚSQUEDA
	const [openSearchProducts, setOpenSearchProducts] = useState<HTMLInputElement | null>(null)

	// ABRIR MENU DE BÚSQUEDA
	const handleSearchProducts = (ev: MouseEvent<HTMLInputElement>) =>
		setOpenSearchProducts(ev.currentTarget)
	const closeSearchProducts = () => setOpenSearchProducts(null)

	// REMOVER PRODUCTOS
	const removeProduct = (index: number) => () => {
		// ELIMINAR
		const productsCopy = [...productsList]
		const filteredProducts = productsCopy.filter((_product: string, key: number) => index !== key)

		// ACTUALIZAR
		setProductList(filteredProducts)
		props.onChange && props.onChange('products', filteredProducts)
	}

	// CARGAR CATEGORÍA
	const setCategory = (ev: ChangeEvent<{ name?: string | undefined; value: unknown }>) => {
		// CERRAR
		closeSearchProducts()

		// SELECCIONAR
		const category: string = ev.target.value as string
		setSelectedCategory(category)

		// ASIGNAR A SLIDER
		const companyCategories: string[] | undefined = company?.categories
		if (companyCategories) {
			const products: string[] = companyProducts
				?.map((product: Product) => (product.category === category ? product.sku : false))
				.filter(Boolean) as string[]
			// ACTUALIZAR
			products.push('')
			setProductList(products)

			// ENVIAR
			props.onChange && props.onChange('products', products)
		}
	}

	// ALERTA DE CHECKOUT
	const { onChangeCheckoutOptions, checkoutOptions } = props
	const showCheckoutAlert = useCallback(() => {
		// DEFAULT PROPS
		const checkoutSettings: FormCheckout = checkoutOptions || {
			allowSelectCategory: false,
			showcaseMode: false,
			showSearch: false,
			shippingNotIncluded: false,
			minimumPurchase: 0,
			taxesPercentage: 0,
			cardPercentage: 0,
			taxesNotIncluded: false,
			noEmptyCart: true,
		}

		// GUARDAR MÉTODOS DE ENVÍO
		const saveCheckoutShippings = (shippingsList: ShippingPrice[]) =>
			(checkoutSettings.shippingPrices = shippingsList)

		// GUARDAR CHECKS
		const handleCheckoutSettings = (name: string) => (
			_ev: React.ChangeEvent<{}>,
			checked: boolean
		) => (checkoutSettings[name] = checked)

		// GUARDAR INPUTS
		const saveCheckoutInputs = (ev: React.ChangeEvent<HTMLInputElement>) =>
			(checkoutSettings[ev.target.name] = +ev.target.value)

		// ALERTA DE MÉTODOS DE ENVÍO
		const shippingMethods = () =>
			window.Alert({
				title: lang.components.products.checkoutInputs[0],
				body: lang.components.products.shippingAlert,
				onHide: () => setTimeout(showCheckoutAlert, 300),
				onConfirm: () => onChangeCheckoutOptions && onChangeCheckoutOptions(checkoutSettings),
				type: 'confirm',
				cancelBtn: <></>,
				customElements: (
					<ShippingMethods
						defaultList={checkoutSettings.shippingPrices}
						onChange={saveCheckoutShippings}
					/>
				),
			})

		window.Alert({
			...lang.components.products.checkoutAlert,
			type: 'confirm',
			maxWidth: 484,
			onHide: () => window.hideAlert(),
			onConfirm: () => onChangeCheckoutOptions && onChangeCheckoutOptions(checkoutSettings),
			customElements: (
				<div style={{ marginTop: '15px' }}>
					<FormControl component='fieldset' className={Styles.checkoutOptions}>
						<FormGroup className={Styles.checkoutInputs}>
							<Button
								onClick={shippingMethods}
								variant='contained'
								color='primary'
								startIcon={<Motorcycle />}>
								{lang.components.products.checkoutInputs[0]}
							</Button>
							<TextField
								label={lang.components.products.checkoutInputs[1]}
								variant='outlined'
								fullWidth
								type='number'
								placeholder='0%'
								name='taxesPercentage'
								defaultValue={checkoutSettings.taxesPercentage || ''}
								onChange={saveCheckoutInputs}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<MoneyOff color='primary' />
										</InputAdornment>
									),
								}}
							/>
							<TextField
								label={lang.components.products.checkoutInputs[2]}
								variant='outlined'
								fullWidth
								type='number'
								placeholder='3%'
								name='cardPercentage'
								defaultValue={checkoutSettings.cardPercentage || ''}
								onChange={saveCheckoutInputs}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<CreditCard color='primary' />
										</InputAdornment>
									),
								}}
							/>
							<TextField
								style={{ marginTop: '15px' }}
								label={lang.components.products.checkoutInputs[3]}
								variant='outlined'
								fullWidth
								type='number'
								placeholder='0.00'
								name='minimumPurchase'
								defaultValue={checkoutSettings.minimumPurchase || ''}
								onChange={saveCheckoutInputs}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<span>{badge === 'GTQ' ? 'Q' : badge.charAt(0)}</span>
										</InputAdornment>
									),
								}}
							/>
						</FormGroup>
						<FormGroup className={Styles.checkoutChecks}>
							<FormControlLabel
								control={
									<Checkbox
										onChange={handleCheckoutSettings('showcaseMode')}
										defaultChecked={checkoutSettings.showcaseMode}
									/>
								}
								label={lang.components.products.checkoutOptions[0]}
							/>
							<FormControlLabel
								control={
									<Checkbox
										onChange={handleCheckoutSettings('showSearch')}
										defaultChecked={checkoutSettings.showSearch}
									/>
								}
								label={lang.components.products.checkoutOptions[1]}
							/>
							<FormControlLabel
								control={
									<Checkbox
										onChange={handleCheckoutSettings('allowSelectCategory')}
										defaultChecked={checkoutSettings.allowSelectCategory}
									/>
								}
								label={lang.components.products.checkoutOptions[2]}
							/>
							<FormControlLabel
								control={
									<Checkbox
										onChange={handleCheckoutSettings('taxesNotIncluded')}
										defaultChecked={checkoutSettings.taxesNotIncluded}
									/>
								}
								label={lang.components.products.checkoutOptions[3]}
							/>
							<FormControlLabel
								control={
									<Checkbox
										onChange={handleCheckoutSettings('shippingNotIncluded')}
										defaultChecked={checkoutSettings.shippingNotIncluded}
									/>
								}
								label={lang.components.products.checkoutOptions[4]}
							/>
						</FormGroup>
					</FormControl>
				</div>
			),
		})
	}, [lang, onChangeCheckoutOptions, checkoutOptions, badge])

	// ALERTA DE PRODUCTOS
	const productsAlert = async () => {
		closeSearchProducts()

		// LEER PRODUCTOS
		const listCopy = [...productsList]
		let tmpProduct: Product | undefined

		// GUARDAR PRODUCTO
		const saveProduct = (_ev: React.ChangeEvent<{}>, product: string | Product | null) => {
			// AGREGAR
			if (product && typeof product !== 'string') tmpProduct = product
		}

		// MOSTRAR
		window.Alert({
			type: 'confirm',
			...lang.components.products.alert,
			onHide: () => window.hideAlert(),
			onConfirm: () => {
				// AGREGAR
				if (tmpProduct) {
					listCopy.unshift(tmpProduct.sku)
					setProductList(listCopy)

					// ENVIAR
					props.onChange && props.onChange('products', listCopy)
				}
			},
			customElements: (
				<div style={{ position: 'relative', marginTop: '10px' }}>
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
			),
		})
	}

	// OBTENER TODOS LOS PRODUCTOS
	useCompanyProducts(setCompanyProducts, undefined, company?.id, true)

	return (
		<>
			<Input
				placeholder={lang.components.placeholder.products}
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
					{productsList.map((productId: string, key: number) => {
						// PRODUCTO
						let currentProduct: Product | undefined = companyProducts?.find((product: Product) =>
							product ? product.sku === productId : false
						)

						// CARGANDO
						if (companyProducts === null)
							return (
								<div className={Styles.product} key={`product_${props.id}_${key}`}>
									<Skeleton variant='rect' width={210} height={118} />
								</div>
							)
						// PRODUCTOS
						else
							return (
								<div>
									<span>
										{currentProduct ? currentProduct.title : lang.components.products.addProduct}
									</span>
									<div
										className={Styles.product}
										onClick={currentProduct ? undefined : handleSearchProducts}
										key={`product_${props.id}_${key}`}>
										{currentProduct && (
											<IconButton onClick={removeProduct(key)} className={Styles.productClose}>
												<Close />
											</IconButton>
										)}
										{productId ? (
											<img src={currentProduct?.picture[0]} alt={currentProduct?.picture[0]} />
										) : (
											<Add />
										)}
									</div>
								</div>
							)
					})}
				</div>
			</div>
			<Tooltip placement='top' title={lang.components.products.checkout} arrow>
				<IconButton
					className={Styles.actionBtn}
					style={props.active ? undefined : { display: 'none' }}
					onClick={showCheckoutAlert}>
					<SettingsOutlined />
				</IconButton>
			</Tooltip>
			<Menu
				keepMounted
				anchorEl={openSearchProducts}
				open={Boolean(openSearchProducts)}
				onClose={closeSearchProducts}
				id='products-menu'>
				<MenuItem>
					<FormControl fullWidth>
						<InputLabel id='category-select'>{lang.components.products.add[0]}</InputLabel>
						<Select
							fullWidth
							labelId='category-select'
							id='category-select'
							onChange={setCategory}
							value={selectedCategory}>
							{company?.categories?.map((category: string, key: number) => (
								<MenuItem key={`product_select_${key}`} value={category}>
									{category}
								</MenuItem>
							))}
						</Select>
					</FormControl>
				</MenuItem>
				<MenuItem onClick={productsAlert}>
					<Search style={{ marginRight: '10px' }} />
					{lang.components.products.add[1]}
				</MenuItem>
			</Menu>
		</>
	)
}

export default ProductSlider
