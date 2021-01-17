// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormHelperText from '@material-ui/core/FormHelperText/FormHelperText'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'

// COMPONENTES
import ProductCard from 'Components/ProductCard/ProductCard'
import ProductBackdrop from 'Components/ProductCard/ProductBackdrop'

// UTILS
import { getProducts } from 'Utils/Products'

interface ProductComponent extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
	formValues?: any
	badge: string
}

const ProductSlider: React.FC<ProductComponent> = (props: ProductComponent) => {
	// PRODUCTOS
	const [productList, setProductList] = useState<Product[]>([])

	// BACKDROP
	const [currentProduct, setCurrentProduct] = useState<CurrentProduct | null>(null)
	const openBackdropProduct = (product: CurrentProduct) => () => setCurrentProduct(product)
	const closeBackdropProduct = () => setCurrentProduct(null)

	// STRINGS
	const lang = useStrings()

	// ENVIAR A FORMULARIO
	const sendProduct = (product: ProductSelected, index: number) => {
		// AGREGAR PRODUCTO
		const products = props.value || []
		const tmpProductList = [...productList]

		// @ts-ignore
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
			product.product.id,
			product.product.stockOption,
			product.product.count,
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
	useEffect(() => {
		getProducts().then((products: Product[]) => {
			// PRODUCTOS
			const productsFilter: Product[] = productsProps
				?.map((id: string) => {
					// BUSCAR
					let current: number = -1
					products.forEach((product: Product, pIndex: number) => {
						if (product.id === id) current = pIndex
					})

					// RETORNAR
					if (current >= 0) return products[current]
					else return undefined
				})
				.filter(Boolean)
				.sort((prevProduct?: Product) => (prevProduct?.featured ? -1 : 0)) as Product[]

			setProductList(productsFilter)
		})
	}, [productsProps])

	return (
		<>
			<h3 className={Styles.title} style={{ fontSize: '1rem' }}>
				{props.label || lang.newForm.defValues.title}
			</h3>
			<div className={Styles.sliderContainer}>
				<div className={Styles.slider}>
					{productList?.map((productSpace: Product | null, key: number) => (
						<ProductCard
							badge={props.badge}
							productSpace={productSpace}
							index={key}
							key={`product_card_${props.name}_${props.id}_${key}`}
							openBackdropProduct={openBackdropProduct}
						/>
					))}
				</div>
			</div>
			<FormHelperText error={props.error} className={Styles.helperOrError}>
				{props.error && <InfoOutlined />} {props.helper}
			</FormHelperText>
			<ProductBackdrop
				badge={props.badge}
				currentProduct={currentProduct}
				closeBackdropProduct={closeBackdropProduct}
				name={props.name}
				onAddProduct={sendProduct}
				id={props.id}
			/>
		</>
	)
}

export default ProductSlider
