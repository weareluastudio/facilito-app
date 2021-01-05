// REACT
import React, { useEffect, useState } from 'react'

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
import { getProducts } from 'Utils/Products'
import Skeleton from '@material-ui/lab/Skeleton/Skeleton'

const ProductSlider: React.FC<FormContainerProps> = (props: FormContainerProps) => {
	// STRINGS
	const lang = useStrings()
	const company = useCompany()

	// PRODUCTOS
	const [companyProducts, setCompanyProducts] = useState<Product[] | null>([])
	const [productsList, setProductList] = useState<string[]>(
		props.products ? [...props.products] : ['']
	)

	// REMOVER PRODUCTOS
	const removeProduct = (index: number) => () => {
		// ELIMINAR
		const productsCopy = [...productsList]
		const filteredProducts = productsCopy.filter((_product: string, key: number) => index !== key)

		// ACTUALIZAR
		setProductList(filteredProducts)
		props.onChange && props.onChange('products', filteredProducts)
	}

	// ALERTA DE PRODUCTOS
	const productsAlert = async () => {
		// LEER PRODUCTOS
		const listCopy = [...productsList]

		// GUARDAR PRODUCTO
		const saveProduct = (_ev: any, product: string | Product | null) => {
			// AGREGAR
			if (product && typeof product !== 'string') listCopy.unshift(product.sku)
		}

		// MOSTRAR
		window.Alert({
			type: 'confirm',
			...lang.components.products.alert,
			onConfirm: () => {
				setProductList(listCopy)
				// ENVIAR
				props.onChange && props.onChange('products', listCopy)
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

	const compProducts: string[] | undefined = company?.products
	useEffect(() => {
		const readProducts = async () => {
			// LEER PRODUCTOS
			const productsSKU = compProducts || []
			const allProducts = await getProducts()

			// ASIGNAR PRODUCTOS
			const reqProducts: Product[] = allProducts.filter((product: Product) =>
				product ? productsSKU.includes(product.sku) : false
			)
			setCompanyProducts(reqProducts)
		}
		readProducts()
	}, [compProducts])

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
					{productsList.map((productSKU: string, key: number) => {
						// PRODUCTO
						let currentProduct: Product | undefined = companyProducts?.find((product: Product) =>
							product ? product.sku === productSKU : false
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
								<div
									className={Styles.product}
									onClick={currentProduct ? undefined : productsAlert}
									key={`product_${props.id}_${key}`}>
									{currentProduct && (
										<IconButton onClick={removeProduct(key)} className={Styles.productClose}>
											<Close />
										</IconButton>
									)}
									{productSKU ? (
										<img src={currentProduct?.picture[0]} alt={currentProduct?.picture[0]} />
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

export default ProductSlider
