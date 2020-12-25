// REACT
import React, { useState, useRef, MutableRefObject } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Autocomplete from '@material-ui/lab/Autocomplete'
import IconButton from '@material-ui/core/IconButton'
import TextField from '@material-ui/core/TextField'
import Input from '@material-ui/core/Input'

// STRINGS
import { useCompany, useStrings } from 'Hooks/Context'

// ICONOS
import Close from '@material-ui/icons/Close'
import Add from '@material-ui/icons/Add'

// UTILS
import { getProduct } from 'Utils/Products'

const ProductSlider: React.FC<FormContainerProps> = (props: FormContainerProps) => {
	// STRINGS
	const lang = useStrings()
	const company = useCompany()

	// PRODUCTOS
	const companyProducts: MutableRefObject<Product[]> = useRef([])
	const [productsList, setProductList] = useState<(Product | null)[]>(
		props.products ? [...props.products, null] : [null]
	)

	// REMOVER PRODUCTOS
	const removeProduct = (index: number) => () => {
		// ELIMINAR
		const productsCopy = [...productsList]
		const filtered = productsCopy.filter((_product: Product | null, key: number) => index !== key)

		// ACTUALIZAR
		setProductList(filtered)
	}

	// ALERTA DE PRODUCTOS
	const productsAlert = async () => {
		// ALERTA DE INICIO
		if (companyProducts.current.length === 0)
			window.Alert({ ...lang.components.products.wait, type: 'window', fixed: true })

		// LEER PRODUCTOS
		const listCopy = [...productsList]
		const productsSKU = company?.products || []
		const productsRequest = productsSKU.map((sku: string) => getProduct(sku))
		companyProducts.current =
			companyProducts.current.length > 0
				? companyProducts.current
				: await Promise.all(productsRequest)

		// GUARDAR PRODUCTO
		const saveProduct = (_ev: any, product: Product | null | string) => {
			// AGREGAR
			if (product && typeof product !== 'string') listCopy.unshift(product)
		}

		// MOSTRAR
		window.Alert({
			type: 'confirm',
			...lang.components.products.alert,
			onConfirm: () => {
				setProductList(listCopy)
				// ENVIAR
				const products = listCopy.filter((product: Product | null) => product !== null) as Product[]
				props.onChange && props.onChange('products', products)
			},
			customElements: (
				<div style={{ position: 'relative' }}>
					<Autocomplete
						freeSolo
						id='product-search'
						options={companyProducts.current}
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
			<div className={Styles.sliderContainer}>
				<div className={Styles.slider}>
					{productsList.map((productSpace: Product | null, key: number) => (
						<div
							className={Styles.product}
							onClick={productSpace === null ? productsAlert : undefined}
							key={`product_${props.id}_${key}`}>
							{productSpace !== null && (
								<IconButton onClick={removeProduct(key)} className={Styles.productClose}>
									<Close />
								</IconButton>
							)}
							{productSpace?.picture ? (
								<img src={productSpace.picture} alt={productSpace.sku} />
							) : (
								<Add />
							)}
						</div>
					))}
				</div>
			</div>
		</>
	)
}

export default ProductSlider
