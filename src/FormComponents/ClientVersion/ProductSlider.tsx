// REACT
import React, { ChangeEvent, useEffect, useState } from 'react'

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
import { getProducts } from 'Utils/Products'

interface ProductComponent extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
	badge: string
}

const ProductSlider: React.FC<ProductComponent> = (props: ProductComponent) => {
	// ESTADO
	const [productsCount, setProductsCount] = useState<number[]>(
		props.products ? props.products?.map(() => 0) : [0]
	)
	const [productsExtrasCount, setProductsExtrasCount] = useState<(Extra | undefined)[][]>(
		props.products ? props.products?.map(() => []) : []
	)

	// PRODUCTOS
	const [productList, setProductList] = useState<Product[]>([])

	// BACKDROP
	const [currentProduct, setCurrentProduct] = useState<CurrentProduct | null>(null)
	const openBackdropProduct = (product: CurrentProduct) => () => setCurrentProduct(product)
	const closeBackdropProduct = () => setCurrentProduct(null)

	// STRINGS
	const lang = useStrings()

	// AUMENTAR/DISMINUIR CONTADOR
	const changeProductCount = (
		index: number,
		add: number,
		extrasCopy?: (Extra | undefined)[][]
	) => () => {
		// STOCK
		const stock = productList ? productList[index].count : 0

		// SUMAR
		const countCopy = [...productsCount]
		countCopy[index] = Math.max(0, countCopy[index] + add)
		countCopy[index] = Math.min(countCopy[index], stock)

		// ACTUALIZAR
		setProductsCount(countCopy)

		// STRING DE PRODUCTOS
		const productsStr = productList
			? productList
					.map((product: Product, key: number) => {
						const selectedExtras = extrasCopy || productsExtrasCount
						const extras: number = selectedExtras[key]
							.map((firstExtra: Extra | undefined) => (firstExtra ? firstExtra.price : 0))
							.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

						if (countCopy[key] > 0)
							return [
								`${countCopy[key]} ${product.unitName} de ${product.title}`,
								extras +
									(product.isPromo ? product.promoPrice || 0 : product.price) * countCopy[key],
								product.picture,
							]
						else return undefined
					})
					.filter(Boolean)
			: ''

		// CANTIDAD TOTAL
		const totalPrice = productList
			? productList
					?.map((product: Product, key: number) => {
						const selectedExtras = extrasCopy || productsExtrasCount
						const extras: number = selectedExtras[key]
							.map((firstExtra: Extra | undefined) => (firstExtra ? firstExtra.price : 0))
							.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

						if (countCopy[key] > 0)
							return (
								extras +
								(product.isPromo ? product.promoPrice || 0 : product.price) * countCopy[key]
							)
						else return 0
					})
					.reduce((price: number, nextPrice: number) => price + nextPrice)
			: 0

		// ENVIAR
		props.setFieldValue && props.setFieldValue(props.name + '_' + props.id, productsStr)
		props.setFieldValue && props.setFieldValue(`summary_${props.name}_${props.id}`, totalPrice)
	}

	// AUMENTAR/DISMINUIR CONTADOR DE EXTRAS
	const changeProductExtras = (currentProduct: CurrentProduct, index: number, extra: Extra) => (
		ev: ChangeEvent<HTMLInputElement>
	) => {
		// ASIGNAR EXTRA
		const checked = ev.target.checked
		const extrasCopy = [...productsExtrasCount]

		if (checked) extrasCopy[currentProduct.index][index] = extra
		else {
			const currentExtra: (Extra | undefined)[] = [...extrasCopy[currentProduct.index]]
			currentExtra[index] = undefined
			extrasCopy[currentProduct.index] = currentExtra
		}

		// ACTUALIZAR
		setProductsExtrasCount(extrasCopy)
		changeProductCount(currentProduct.index, 0, extrasCopy)()
		props.setFieldValue && props.setFieldValue(`extras_${props.name}_${props.id}`, extrasCopy)
	}

	// OBTENER PRODUCTOS
	const productsProps = props.products
	useEffect(() => {
		getProducts().then((products: Product[]) => {
			const productsFilter: Product[] = products.filter((product: Product) =>
				productsProps?.includes(product.sku)
			)
			setProductList(productsFilter)
		})
	}, [productsProps])

	return (
		<>
			<h2 className={Styles.title}>{props.label || lang.newForm.defValues.title}</h2>
			<div className={Styles.sliderContainer}>
				<div className={Styles.slider}>
					{productList.map((productSpace: Product | null, key: number) => (
						<ProductCard
							badge={props.badge}
							productSpace={productSpace}
							index={key}
							key={`product_card_${props.name}_${props.id}_${key}`}
							productsCount={productsCount}
							name={props.name}
							id={props.id}
							openBackdropProduct={openBackdropProduct}
							changeProductCount={changeProductCount}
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
				productsExtrasCount={productsExtrasCount}
				name={props.name}
				changeProductExtras={changeProductExtras}
				closeBackdropProduct={closeBackdropProduct}
			/>
		</>
	)
}

export default ProductSlider
