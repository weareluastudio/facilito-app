// REACT
import React, { useEffect, useState, useContext } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import { useTheme } from '@material-ui/core/styles'
import FormHelperText from '@material-ui/core/FormHelperText/FormHelperText'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'
import ArrowDropDown from '@material-ui/icons/ArrowDropDown'
import ShoppingCart from '@material-ui/icons/ShoppingCart'

// COMPONENTES
import ProductBackdrop from 'Components/ProductCard/Components/ProductBackdrop'
import ProductCard from 'Components/ProductCard/ProductCard'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'
import Collapse from '@material-ui/core/Collapse'

const ProductSlider: React.FC = () => {
	// PRODUCTOS
	const [productList, setProductList] = useState<Product[]>([])

	// COLLAPSE
	const [collapsed, setCollapsed] = useState<boolean>(false)

	// BACKDROP
	const [currentProduct, setCurrentProduct] = useState<CurrentProduct | null>(null)
	const openBackdropProduct = (product: CurrentProduct) => () => setCurrentProduct(product)
	const closeBackdropProduct = () => setCurrentProduct(null)

	// FORM PROPS
	const props = useContext(FormContext)

	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// CAMBIAR COLLAPSED
	const toggleCollapsed = () => setCollapsed(!collapsed)

	// ENVIAR A FORMULARIO
	const sendProduct = (product: ProductSelected, index: number) => {
		// AGREGAR PRODUCTO
		const products = props.value || []
		const tmpProductList = [...productList]

		const extras = props.formValues
			? props.formValues[`extras_${props.name}_${props.id}`] || []
			: []

		// ACTUALIZAR LISTA CON CONTADORES
		tmpProductList[index] = {
			...tmpProductList[index],
			count: tmpProductList[index].count - product.count,
		}

		// AGREGAR
		products.push([
			`${product.count} x ${product.product.title}`,
			product.totalPrice,
			product.product.picture[0],
			product.count,
			product.product.sku,
			product.product.stockOption,
			product.product.count,
			product.product.category,
		])
		extras.push(product.extras)

		// PRECIO TOTAL
		const totalPrice = products
			.map((productVal: number[]) => productVal[1])
			.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

		// ENVIAR
		props.setFieldValue && props.setFieldValue(`${props.name}_${props.id}`, products)
		props.setFieldValue && props.setFieldValue(`summary_${props.name}_${props.id}`, totalPrice)
		props.setFieldValue && props.setFieldValue(`extras_${props.name}_${props.id}`, extras)

		// ACTUALIZAR LISTA
		setProductList(tmpProductList)
	}

	// OBTENER PRODUCTOS
	const productsProps = props.products
	const products = props.productsList
	useEffect(() => {
		// PRODUCTOS
		const productsFilter: Product[] = productsProps
			?.map((id: string) => {
				// BUSCAR
				let current: number = -1
				products.forEach((product: Product, pIndex: number) => {
					if (product.sku === id) current = pIndex
				})

				// RETORNAR
				if (current >= 0) return products[current]
				else return undefined
			})
			.filter(Boolean)
			.sort((prevProduct?: Product) => (prevProduct?.featured ? -1 : 0)) as Product[]

		setProductList(productsFilter)
	}, [productsProps, products])

	return (
		<>
			<div
				style={
					props.allowProductDropdown
						? {
								border: '2px solid rgba(0,0,0,.3)',
								borderColor: !collapsed ? theme.palette.primary.main : 'transparent',
								padding: '18.5px 32px 18.5px 14px',
								borderRadius: '15px',
						  }
						: undefined
				}
				className={Styles.dropDownLabel}
				onClick={props.allowProductDropdown ? toggleCollapsed : undefined}>
				{props.allowProductDropdown && <ShoppingCart />}
				<h3 className={Styles.title} style={{ fontSize: '1rem' }}>
					{props.label || lang.newForm.defValues.title}
				</h3>
			</div>
			<ArrowDropDown
				className={Styles.dropdownIcon}
				style={{ transform: `rotateZ(${collapsed ? '180' : '0'}deg)` }}
			/>
			<Collapse in={props.allowProductDropdown ? collapsed : true}>
				<div className={Styles.sliderContainer}>
					<div className={Styles.slider}>
						{productList?.map((productSpace: Product | null, key: number) => (
							<ProductCard
								key={`product_card_${props.name}_${props.id}_${key}`}
								openBackdropProduct={openBackdropProduct}
								productSpace={productSpace}
								index={key}
							/>
						))}
					</div>
				</div>
			</Collapse>

			<FormHelperText error={props.error} className={Styles.helperOrError}>
				{props.error && <InfoOutlined />} {props.helper}
			</FormHelperText>
			<ProductBackdrop
				closeBackdropProduct={closeBackdropProduct}
				showCaseMode={props.showcaseMode}
				currentProduct={currentProduct}
				onAddProduct={sendProduct}
				name={props.name}
				id={props.id}
			/>
		</>
	)
}

export default ProductSlider
