// REACT
import React, { ChangeEvent, useState } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormHelperText from '@material-ui/core/FormHelperText/FormHelperText'
import ButtonGroup from '@material-ui/core/ButtonGroup/ButtonGroup'
import IconButton from '@material-ui/core/IconButton/IconButton'
import Backdrop from '@material-ui/core/Backdrop/Backdrop'
import Button from '@material-ui/core/Button/Button'
import { useTheme } from '@material-ui/core'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'
import Close from '@material-ui/icons/Close'
import Checkbox from '@material-ui/core/Checkbox/Checkbox'
import FormControlLabel from '@material-ui/core/FormControlLabel/FormControlLabel'

interface ProductComponent extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
}
interface CurrentProduct {
	index: number
	product: Product
}

const ProductSlider: React.FC<ProductComponent> = (props: ProductComponent) => {
	// ESTADO
	const [productsCount, setProductsCount] = useState<number[]>(
		props.products ? props.products?.map(() => 0) : [0]
	)
	const [productsExtrasCount, setProductsExtrasCount] = useState<(Extra | undefined)[][]>(
		props.products ? props.products?.map(() => []) : []
	)

	// BACKDROP
	const [currentProduct, setCurrentProduct] = useState<CurrentProduct | null>(null)
	const openBackdropProduct = (product: CurrentProduct) => () => setCurrentProduct(product)
	const closeBackdropProduct = () => setCurrentProduct(null)

	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// AUMENTAR/DISMINUIR CONTADOR
	const changeProductCount = (
		index: number,
		add: number,
		extrasCopy?: (Extra | undefined)[][]
	) => () => {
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
						const selectedExtras = extrasCopy || productsExtrasCount
						const extras: number = selectedExtras[key]
							.map((firstExtra: Extra | undefined) => (firstExtra ? firstExtra.price : 0))
							.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

						if (countCopy[key] > 0)
							return [
								`${countCopy[key]} ${product.unitName} de ${product.title} (${product.sku})`,
								extras + product.price * countCopy[key],
							]
						else return undefined
					})
					.filter(Boolean)
			: ''

		// CANTIDAD TOTAL
		const totalPrice = props.products
			? props.products
					?.map((product: Product, key: number) => {
						const selectedExtras = extrasCopy || productsExtrasCount
						const extras: number = selectedExtras[key]
							.map((firstExtra: Extra | undefined) => (firstExtra ? firstExtra.price : 0))
							.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

						if (countCopy[key] > 0)
							return extras + (product.promoPrice || product.price) * countCopy[key]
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
								<img
									src={productSpace.picture}
									alt={productSpace.title}
									onClick={openBackdropProduct({
										index: key,
										product: productSpace,
									})}
								/>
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
			<Backdrop className={Styles.productBackdrop} open={Boolean(currentProduct)}>
				{currentProduct?.product && (
					<>
						<IconButton onClick={closeBackdropProduct} className={Styles.backdropClose}>
							<Close />
						</IconButton>
						<div className={Styles.productContentBack}>
							<img src={currentProduct.product.picture} alt={currentProduct.product.title} />
							<div className={Styles.productInfo}>
								<h3>{currentProduct.product.title}</h3>
								<p>{currentProduct.product.description}</p>
								{currentProduct.product.category && (
									<p>
										<strong>{lang.components.products.info.category}</strong>{' '}
										{currentProduct.product.category}
									</p>
								)}
								<p>
									<strong>{lang.components.products.info.price}</strong> Q
									{currentProduct.product.promoPrice || currentProduct.product.price}
								</p>
								<p>
									<strong>{lang.components.products.info.sku}</strong> {currentProduct.product.sku}
								</p>
								{currentProduct.product.extras &&
									currentProduct.product.extras.map((extra: Extra, key: number) => (
										<div
											className={Styles.productExtraCounter}
											key={`product_${currentProduct.product.title}_${key}`}>
											<FormControlLabel
												control={
													<Checkbox
														color='primary'
														onChange={changeProductExtras(currentProduct, key, extra)}
														inputProps={{ 'aria-label': `${extra.title} Q${extra.price}` }}
														checked={Boolean(productsExtrasCount[currentProduct.index][key])}
														name='checkedI'
													/>
												}
												label={`${extra.title} Q${extra.price}`}
											/>
										</div>
									))}
							</div>
						</div>
					</>
				)}
			</Backdrop>
		</>
	)
}

export default ProductSlider
