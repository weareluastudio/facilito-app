// REACT
import React, { ChangeEvent, useEffect, useState } from 'react'

// ESTILOS
import Styles from './ProductCard.module.scss'

// MATERIAL
import ClickAwayListener from '@material-ui/core/ClickAwayListener'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import ButtonGroup from '@material-ui/core/ButtonGroup'
import IconButton from '@material-ui/core/IconButton'
import Backdrop from '@material-ui/core/Backdrop'
import Checkbox from '@material-ui/core/Checkbox'
import Button from '@material-ui/core/Button'

// ICONOS
import Close from '@material-ui/icons/Close'
import Check from '@material-ui/icons/Check'

// HOOKS
import { useStrings } from 'Hooks/Context'

// VIEWER
import SwipeViewer from 'Components/SwipeViewer/SwipeViewer'

interface ProductBackdropProps {
	onAddProduct: (product: ProductSelected, index: number) => unknown
	currentProduct: CurrentProduct | null
	closeBackdropProduct: EmptyFunction
	badge: string
	name: string
	id: number
}

const ProductBackdrop = (props: ProductBackdropProps) => {
	// STRINGS
	const lang = useStrings()

	// CONTADOR DE PRODUCTOS
	const [productsCounter, setProductsCounter] = useState<number>(0)
	const [extrasCounter, setExtrasCounter] = useState<(Extra | null)[]>(
		props.currentProduct?.product.extras
			? props.currentProduct?.product.extras?.map(() => null)
			: []
	)

	// AGREGAR A CONTADOR
	const handleProductCounter = (add: number) => () => {
		const added = Math.min(
			Math.max(0, productsCounter + add),
			props.currentProduct?.product.stockOption === 'inf'
				? Infinity
				: props.currentProduct?.product.stockOption === 'ctn'
				? Infinity
				: props.currentProduct?.product.count || 0
		)
		setProductsCounter(added)
	}

	// ENVIAR PRODUCTO
	const sendProduct = async () => {
		if (props.currentProduct?.product) {
			// CREAR PRODUCTO A ENVIAR
			const extras = extrasCounter.filter(Boolean) as Extra[]
			const price: number =
				(props.currentProduct?.product.isPromo
					? props.currentProduct?.product.promoPrice
					: props.currentProduct?.product.price) || 0

			// PRODUCTO
			const cartProduct: ProductSelected = {
				product: props.currentProduct?.product,
				count: productsCounter,
				extras,
				totalPrice:
					price * productsCounter +
					extras
						.map((extra: Extra) => extra.price * productsCounter)
						.reduce((price: number, nextPrice: number) => price + nextPrice, 0),
			}

			// ENVIAR
			if (cartProduct.count > 0) {
				// AGREGAR
				props.onAddProduct(cartProduct, props.currentProduct.index)

				// REINICIAR
				setProductsCounter(0)
				setExtrasCounter([])
			}

			// CERRAR
			props.closeBackdropProduct()
		}
	}

	// AGREGAR UN EXTRA
	const handleProductExtra = (index: number, extra: Extra) => (
		_ev: ChangeEvent<HTMLInputElement>,
		checked: boolean
	) => {
		// AGREGAR
		const extrasCounterCopy = [...extrasCounter]
		extrasCounterCopy[index] = checked ? extra : null

		// ACTUALIZAR
		setExtrasCounter(extrasCounterCopy)
	}

	// ASIGNAR EXTRAS
	const extras = props.currentProduct?.product.extras
	useEffect(() => {
		setExtrasCounter(extras ? extras.map(() => null) : [])
	}, [extras])

	// CERRAR
	const onClose = () => {
		setProductsCounter(0)
		props.closeBackdropProduct()
	}

	return (
		<Backdrop className={Styles.productBackdrop} open={Boolean(props.currentProduct)}>
			{props.currentProduct?.product && (
				<>
					<IconButton onClick={onClose} className={Styles.backdropClose}>
						<Close />
					</IconButton>

					<ClickAwayListener onClickAway={props.closeBackdropProduct}>
						<div className={Styles.productContentBack}>
							<SwipeViewer
								images={props.currentProduct.product.picture}
								alts={props.currentProduct.product.picture.map(
									(_pic: string, index: number) => `${props.name}_${props.id}_pic_${index}`
								)}
							/>
							<div className={Styles.productInfo}>
								<h3>{props.currentProduct.product.title}</h3>
								<p>{props.currentProduct.product.description}</p>
								{props.currentProduct.product.category && (
									<p>
										<strong>{lang.components.products.info.category}</strong>{' '}
										{props.currentProduct.product.category}
									</p>
								)}
								<p>
									<strong>{lang.components.products.info.price}</strong> {props.badge}
									{props.currentProduct.product.isPromo
										? props.currentProduct.product.promoPrice
										: props.currentProduct.product.price}
								</p>
								<p>
									<strong>{lang.components.products.info.sku}</strong>{' '}
									{props.currentProduct.product.sku}
								</p>
								<ButtonGroup
									className={Styles.productCounter}
									color='primary'
									aria-label='primary button group'>
									<Button variant='contained' onClick={handleProductCounter(-1)}>
										-
									</Button>
									<Button>{productsCounter}</Button>
									<Button variant='contained' onClick={handleProductCounter(1)}>
										+
									</Button>
								</ButtonGroup>
								{props.currentProduct.product.extras &&
									props.currentProduct.product.extras.map((extra: Extra, key: number) =>
										props.currentProduct ? (
											<div
												className={Styles.productExtraCounter}
												key={`product_${props.currentProduct.product.title}_${key}`}>
												<FormControlLabel
													control={
														<Checkbox
															color='primary'
															onChange={handleProductExtra(key, extra)}
															checked={extrasCounter[key] !== null}
															name={`checkedI_${props.id}_${key}`}
															inputProps={{
																'aria-label': `${extra.title}${extra.price > 0 ? ' - ' : ''}${
																	extra.price > 0 ? props.badge : ''
																}${extra.price > 0 ? extra.price : ''}`,
															}}
														/>
													}
													label={`${extra.title}${extra.price > 0 ? ' - ' : ''}${
														extra.price > 0 ? props.badge : ''
													}${extra.price > 0 ? extra.price : ''}`}
													className={Styles.productExtra}
												/>
											</div>
										) : null
									)}
								<Button
									type='button'
									variant='contained'
									color='primary'
									className={Styles.addToCart}
									onClick={sendProduct}>
									<Check style={{ marginRight: '10px' }} />
									{lang.components.products.cartConfirmed}
								</Button>
							</div>
						</div>
					</ClickAwayListener>
				</>
			)}
		</Backdrop>
	)
}

export default ProductBackdrop
