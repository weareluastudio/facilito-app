// REACT
import React, { ChangeEvent } from 'react'

// ESTILOS
import Styles from './ProductCard.module.scss'

// MATERIAL
import ClickAwayListener from '@material-ui/core/ClickAwayListener'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import IconButton from '@material-ui/core/IconButton'
import Backdrop from '@material-ui/core/Backdrop'
import Checkbox from '@material-ui/core/Checkbox'

// ICONOS
import Close from '@material-ui/icons/Close'

// HOOKS
import { useStrings } from 'Hooks/Context'

interface ProductBackdropProps {
	currentProduct: CurrentProduct | null
	productsExtrasCount: (Extra | undefined)[][]
	badge: string
	name: string
	changeProductExtras: (
		currentProduct: CurrentProduct,
		index: number,
		extra: Extra
	) => (ev: ChangeEvent<HTMLInputElement>) => any
	closeBackdropProduct: () => any
}

const ProductBackdrop = (props: ProductBackdropProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<Backdrop className={Styles.productBackdrop} open={Boolean(props.currentProduct)}>
			{props.currentProduct?.product && (
				<>
					<IconButton onClick={props.closeBackdropProduct} className={Styles.backdropClose}>
						<Close />
					</IconButton>

					<div className={Styles.productContentBack}>
						<img
							src={props.currentProduct.product.picture}
							alt={props.currentProduct.product.title}
						/>
						<ClickAwayListener onClickAway={props.closeBackdropProduct}>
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
									{props.currentProduct.product.promoPrice || props.currentProduct.product.price}
								</p>
								<p>
									<strong>{lang.components.products.info.sku}</strong>{' '}
									{props.currentProduct.product.sku}
								</p>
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
															onChange={props.changeProductExtras(props.currentProduct, key, extra)}
															inputProps={{
																'aria-label': `${extra.title} ${props.badge}${extra.price}`,
															}}
															checked={Boolean(
																props.productsExtrasCount[props.currentProduct.index][key]
															)}
															name='checkedI'
														/>
													}
													label={`${extra.title} ${props.badge}${extra.price}`}
													className={Styles.productExtra}
												/>
											</div>
										) : null
									)}
							</div>
						</ClickAwayListener>
					</div>
				</>
			)}
		</Backdrop>
	)
}

export default ProductBackdrop
