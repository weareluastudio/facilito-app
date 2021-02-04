// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './ProductCard.module.scss'

// MATERIAL
import ButtonGroup from '@material-ui/core/ButtonGroup'
import IconButton from '@material-ui/core/IconButton'
import Backdrop from '@material-ui/core/Backdrop'
import Button from '@material-ui/core/Button'

// ICONOS
import Close from '@material-ui/icons/Close'
import Check from '@material-ui/icons/Check'

// HOOKS
import { useStrings } from 'Hooks/Context'

// VIEWER
import SwipeViewer from 'Components/SwipeViewer/SwipeViewer'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import Select from '@material-ui/core/Select'
import MenuItem from '@material-ui/core/MenuItem'
import FormGroup from '@material-ui/core/FormGroup'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Checkbox from '@material-ui/core/Checkbox'
import Counter from './Counter'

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
						.map((extra: Extra) => extra.type * productsCounter)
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
	// const handleProductExtra = (index: number, extra: Extra) => (
	// 	_ev: ChangeEvent<HTMLInputElement>,
	// 	checked: boolean
	// ) => {
	// 	// AGREGAR
	// 	const extrasCounterCopy = [...extrasCounter]
	// 	extrasCounterCopy[index] = checked ? extra : null

	// 	// ACTUALIZAR
	// 	setExtrasCounter(extrasCounterCopy)
	// }

	// ASIGNAR EXTRAS
	const extras = props.currentProduct?.product.extras
	useEffect(() => {
		setExtrasCounter(extras ? extras.map(() => null) : [])
	}, [extras])

	return (
		<Backdrop className={Styles.productBackdrop} open={Boolean(props.currentProduct)}>
			{props.currentProduct?.product && (
				<>
					<IconButton onClick={props.closeBackdropProduct} className={Styles.backdropClose}>
						<Close />
					</IconButton>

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
								props.currentProduct.product.extras.map((extra: Extra, key: number) => {
									if (props.currentProduct) {
										return (
											<div className={Styles.productExtra} key={`extra_${key}`}>
												<span>{extra.title}</span>
												{extra.type === 0 ? (
													<FormControl fullWidth>
														<InputLabel id='extra_self_label'>{extra.title}</InputLabel>
														<Select
															fullWidth
															labelId='extra_self_label_select'
															id='extra_self_select'>
															{extra.options.map((exOption: ExtraOpcional, exOptIndex: number) => (
																<MenuItem key={`ex_option_${exOptIndex}`} value={exOption.price}>
																	{exOption.name}
																</MenuItem>
															))}
														</Select>
													</FormControl>
												) : extra.type === 1 ? (
													<FormControl component='fieldset'>
														<FormGroup>
															{extra.options.map((exOption: ExtraOpcional, exMO: number) => (
																<FormControlLabel
																	key={`exMo_${exMO}`}
																	control={<Checkbox name={exOption.name} />}
																	label={exOption.name}
																/>
															))}
														</FormGroup>
													</FormControl>
												) : (
													<Counter max={extra.cant || 0} />
												)}
											</div>
										)
									} else return null
								})}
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
				</>
			)}
		</Backdrop>
	)
}

export default ProductBackdrop
