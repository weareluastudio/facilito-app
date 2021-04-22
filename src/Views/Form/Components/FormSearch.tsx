// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from '../Form.module.scss'

// COMPONENTES
import InputAdornment from '@material-ui/core/InputAdornment'
import TextField from '@material-ui/core/TextField'
import Autocomplete from '@material-ui/lab/Autocomplete'

// ICONOS
import Search from '@material-ui/icons/Search'

// HOOKS
import { useStrings } from 'Hooks/Context'
import ProductBackdrop from 'Components/ProductCard/Components/ProductBackdrop'

// PROPIEDADES
interface FormSearchProps {
	products: Product[]
	components: BlockComponent[]
	setFieldValue?: (name: string, value: any) => unknown
	formValues?: any
	value: any
	className?: string
	showCaseMode: boolean
}

const FormSearch = ({
	products,
	components,
	setFieldValue,
	value,
	formValues,
	className,
	showCaseMode,
}: FormSearchProps) => {
	// PRODUCTOS
	const [productsList, setProductsList] = useState<Product[]>([])
	const [currentKey, setCurrentKey] = useState<number>(0)

	// CURRENT PRODUCT
	const [currentProduct, setCurrentProduct] = useState<CurrentProduct | null>(null)

	// BACKDROP
	const openBackdropProduct = (_ev: any, product: Product | null | string) => {
		if (product && typeof product !== 'string') {
			setCurrentProduct({ product, index: 0 })
		}
	}

	const closeBackdropProduct = () => {
		setCurrentProduct(null)
		setCurrentKey(currentKey + 1)
	}

	// ENVIAR A FORMULARIO
	const sendProduct = (product: ProductSelected) => {
		// AGREGAR PRODUCTO
		const products = value || []

		const extras = formValues ? formValues['extras_products_0'] || [] : []

		// AGREGAR
		products.push([
			`${product.count} x ${product.product.title}`,
			product.totalPrice,
			product.product.picture[0],
			product.count,
			product.product.sku,
			product.product.stockOption,
			product.product.count,
		])
		extras.push(product.extras)

		// PRECIO TOTAL
		const totalPrice = products
			.map((productVal: number[]) => productVal[1])
			.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

		// ENVIAR
		setFieldValue && setFieldValue(`products_0`, products)
		setFieldValue && setFieldValue(`summary_products_0`, totalPrice)
		setFieldValue && setFieldValue(`extras_products_0`, extras)
	}

	// STRINGS
	const lang = useStrings()

	// AGREGAR PRODUCTOS
	useEffect(() => {
		// PRODUCTOS
		const newProductsList: Product[] = []

		// BUSCAR
		components.forEach((component: BlockComponent) => {
			if (component.name === 'products') {
				component.products?.forEach((sku: string) => {
					const currentProduct = products.find((product: Product) => product.sku === sku)
					if (currentProduct) newProductsList.push(currentProduct)
				})
			}
		})

		// ACTUALIZAR
		setProductsList(newProductsList)
	}, [products, components])

	return (
		<>
			<Autocomplete
				className={`${Styles.searchInput} ${className}`}
				freeSolo
				key={`autocomplete_${currentKey}`}
				id='product-search'
				options={productsList || []}
				onChange={openBackdropProduct}
				getOptionLabel={(product) => (product ? product.title : '')}
				noOptionsText='Sin productos'
				renderInput={(params) => (
					<TextField
						{...params}
						label={lang.components.products.alert.title}
						margin='normal'
						variant='outlined'
						fullWidth
						InputProps={{
							...params.InputProps,
							type: 'text',
							startAdornment: (
								<InputAdornment position='start'>
									<Search color='primary' />
								</InputAdornment>
							),
						}}
					/>
				)}
			/>
			<ProductBackdrop
				currentProduct={currentProduct}
				closeBackdropProduct={closeBackdropProduct}
				name='products'
				onAddProduct={sendProduct}
				showCaseMode={showCaseMode}
				id={0}
			/>
		</>
	)
}

export default FormSearch
