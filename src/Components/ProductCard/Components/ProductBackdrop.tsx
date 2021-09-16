// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from '../ProductCard.module.scss'

// MATERIAL
import ButtonGroup from '@material-ui/core/ButtonGroup'
import IconButton from '@material-ui/core/IconButton'
import Backdrop from '@material-ui/core/Backdrop'
import Button from '@material-ui/core/Button'

// ICONOS
import Close from '@material-ui/icons/Close'
import Check from '@material-ui/icons/Check'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// VIEWER
import SwipeViewer from 'Components/SwipeViewer/SwipeViewer'

import ExtraLimited from './ExtraLimited'
import ExtraMultiple from './ExtraMultiple'
import ExtraSelect from './ExtraSelect'

interface ProductBackdropProps {
	onAddProduct: (product: ProductSelected, index: number) => unknown
	currentProduct: CurrentProduct | null
	closeBackdropProduct: EmptyFunction
	showCaseMode: boolean
	name: string
	id: number
}

const ProductBackdrop = (props: ProductBackdropProps) => {
	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

	// CONTADOR DE PRODUCTOS
	const [productsCounter, setProductsCounter] = useState<number>(0)
	const [extrasCounter, setExtrasCounter] = useState<(ExtendExtraOpt[] | undefined)[]>([])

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
			// // VALIDAR EXTRAS
			let invalidExtras: string[] = []
			props.currentProduct.product.extras?.forEach((extra: Extra, index: number) => {
				if (extra.required && !extrasCounter[index]) invalidExtras.push(extra.title)
			})

			// CREAR PRODUCTO A ENVIAR
			const extras = extrasCounter.filter(Boolean).flat() as ExtendExtraOpt[]
			const price: number =
				(props.currentProduct?.product.isPromo
					? props.currentProduct?.product.promoPrice
					: props.currentProduct?.product.price) || 0
			const extrasPrice = extras
				.map((pExtra) => pExtra.price)
				.reduce((fExtra: number, nExtra: number) => fExtra + nExtra, 0)

			// PRODUCTO
			const cartProduct: ProductSelected = {
				product: props.currentProduct?.product,
				count: productsCounter,
				extras,
				totalPrice: price * productsCounter + extrasPrice,
			}

			// ENVIAR
			if (cartProduct.count > 0) {
				if (!invalidExtras.length) {
					// AGREGAR
					props.onAddProduct(cartProduct, props.currentProduct.index)

					// REINICIAR
					setProductsCounter(0)
					setExtrasCounter([])

					// CERRAR
					props.closeBackdropProduct()
				} else
					window.Alert({
						title: lang.components.products.requiredError.title,
						body: lang.components.products.requiredError.body.replace(
							'{{ extras }}',
							invalidExtras.join(', ')
						),
						type: 'error',
					})
			} else window.Alert({ ...lang.components.products.emptyError, type: 'error' })
		}
	}

	// AGREGAR EXTRA SELECCIÓN UNICA
	const addExtra = (index: number, title: string) => (extra: ExtraOpcional[] | undefined) => {
		setExtrasCounter((extras: (ExtendExtraOpt[] | undefined)[]) => {
			const extExtra = (extra?.map((ex: ExtraOpcional) => ({ ...ex, title })) ||
				[]) as ExtendExtraOpt[]
			extras[index] = extExtra
			return extras
		})
	}

	// REINICIAR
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

					<div className={Styles.productContentBack}>
						<SwipeViewer
							images={props.currentProduct.product.picture}
							alts={props.currentProduct.product.picture.map(
								(_pic: string, index: number) => `${props.name}_${props.id}_pic_${index}`
							)}
						/>
						<div className={Styles.productInfo}>
							<h3>{props.currentProduct.product.title}</h3>
							<pre>{props.currentProduct.product.description}</pre>
							{props.currentProduct.product.category && (
								<p>
									<strong>{lang.components.products.info.category}</strong>{' '}
									{props.currentProduct.product.category}
								</p>
							)}
							<p>
								<strong>{lang.components.products.info.price}</strong> {badge}
								{props.currentProduct.product.isPromo
									? props.currentProduct.product.promoPrice
									: props.currentProduct.product.price}
							</p>
							<p>
								<strong>{lang.components.products.info.sku}</strong>{' '}
								{props.currentProduct.product.sku}
							</p>
							{!props.showCaseMode && (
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
							)}
							{props.currentProduct.product.extras &&
								props.currentProduct.product.extras.map((extra: Extra, key: number) => {
									if (props.currentProduct) {
										return (
											<div className={Styles.productExtra} key={`extra_${key}`}>
												<span>{extra.title}</span>
												{extra.type === 0 ? (
													<ExtraSelect
														showCaseMode={props.showCaseMode}
														extra={extra}
														onSelect={addExtra(key, extra.title)}
													/>
												) : extra.type === 1 ? (
													<ExtraMultiple
														showCaseMode={props.showCaseMode}
														extra={extra}
														onSelect={addExtra(key, extra.title)}
													/>
												) : (
													<ExtraLimited
														showCaseMode={props.showCaseMode}
														extra={extra}
														onSelect={addExtra(key, extra.title)}
													/>
												)}
											</div>
										)
									} else return null
								})}
							{!props.showCaseMode && (
								<Button
									variant='contained'
									color='primary'
									onClick={sendProduct}
									className={Styles.addToCart}>
									<Check style={{ marginRight: '10px' }} />
									{lang.components.products.cartConfirmed}
								</Button>
							)}
						</div>
					</div>
				</>
			)}
		</Backdrop>
	)
}

export default ProductBackdrop
