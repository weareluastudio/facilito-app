// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormHelperText from '@material-ui/core/FormHelperText/FormHelperText'
import ButtonGroup from '@material-ui/core/ButtonGroup/ButtonGroup'
import Button from '@material-ui/core/Button/Button'
import { useTheme } from '@material-ui/core'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'

interface ProductComponent extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
}

const ProductSlider: React.FC<ProductComponent> = (props: ProductComponent) => {
	// ESTADO
	const [productsCount, setProductsCount] = useState<number[]>(
		props.products ? props.products?.map(() => 0) : [0]
	)

	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// AUMENTAR/DISMINUIR CONTADOR
	const changeProductCount = (index: number, add: number) => () => {
		// STOCK
		const stock = props.products ? props.products[index].count : 0

		// SUMAR
		const countCopy = [...productsCount]
		countCopy[index] = Math.max(0, countCopy[index] + add)
		countCopy[index] = Math.min(countCopy[index], stock)

		// ACTUALIZAR
		setProductsCount(countCopy)

		// STRING DE PRODUCTOS
		const productsStr = props.products
			? props.products
					.map((product: Product, key: number) => {
						if (countCopy[key] > 0)
							return [
								`${countCopy[key]} ${product.unitName} de ${product.title} (${product.sku})`,
								product.price * countCopy[key],
							]
						else return undefined
					})
					.filter(Boolean)
			: ''

		// CANTIDAD TOTAL
		const totalPrice = props.products
			? props.products
					?.map((product: Product, key: number) => {
						if (countCopy[key] > 0) return (product.promoPrice || product.price) * countCopy[key]
						else return 0
					})
					.reduce((price: number, nextPrice: number) => price + nextPrice)
			: 0

		// ENVIAR
		props.setFieldValue && props.setFieldValue(props.name + '_' + props.id, productsStr)
		props.setFieldValue && props.setFieldValue(`summary_${props.name}_${props.id}`, totalPrice)
	}

	return (
		<>
			<h2 className={Styles.title}>{props.label || lang.newForm.defValues.title}</h2>
			<div className={Styles.sliderContainer}>
				<div className={Styles.slider}>
					{props.products?.map((productSpace: Product | null, key: number) =>
						productSpace ? (
							<div
								className={Styles.product}
								style={{ borderColor: theme.palette.primary.main }}
								key={`${props.name}_${props.id}_product_${key}`}>
								<img src={productSpace.picture} alt={productSpace.title} />
								<div className={Styles.productContent}>
									<strong>{productSpace.title}</strong>
									<span>{productSpace.description}</span>
									<span>Q {productSpace.promoPrice || productSpace.price}</span>
								</div>
								<ButtonGroup
									className={Styles.productCounter}
									color='primary'
									aria-label='primary button group'>
									<Button variant='contained' onClick={changeProductCount(key, -1)}>
										-
									</Button>
									<Button>{productsCount[key]}</Button>
									<Button variant='contained' onClick={changeProductCount(key, 1)}>
										+
									</Button>
								</ButtonGroup>
							</div>
						) : null
					)}
				</div>
			</div>
			<FormHelperText error={props.error} className={Styles.helperOrError}>
				{props.error && <InfoOutlined />} {props.helper}
			</FormHelperText>
		</>
	)
}

export default ProductSlider
