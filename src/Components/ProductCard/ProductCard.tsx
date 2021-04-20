// REACT
import React from 'react'

// ESTILOS
import Styles from './ProductCard.module.scss'

// MATERIAL
import { useTheme } from '@material-ui/core/styles'
import Button from '@material-ui/core/Button'

// ICONS
// import ConfirmationNumber from '@material-ui/icons/ConfirmationNumber'
// import ExposureZero from '@material-ui/icons/ExposureZero'
import ShoppingCart from '@material-ui/icons/ShoppingCart'
// import LocalOffer from '@material-ui/icons/LocalOffer'
import Star from '@material-ui/icons/Star'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// PROPIEDADES
interface ProductCardProps {
	productSpace: Product | null
	index: number
	showcaseMode: boolean
	openBackdropProduct: (product: CurrentProduct) => EmptyFunction
}

const ProductCard = (props: ProductCardProps) => {
	// TEMA Y STRINGS
	const theme = useTheme()
	const lang = useStrings()
	const badge = useBadge()

	return (
		<div className={Styles.container}>
			{props.productSpace && (
				<div
					className={Styles.product}
					style={{
						borderColor: theme.palette.primary.main,
						cursor: props.showcaseMode ? 'no-drop' : 'pointer',
					}}
					onClick={
						props.showcaseMode
							? undefined
							: props.openBackdropProduct({
									index: props.index,
									product: props.productSpace,
							  })
					}>
					<img src={props.productSpace.picture[0]} alt={props.productSpace.title} />
					<div
						className={Styles.productContent}
						style={{ height: props.showcaseMode ? '110px' : '165px' }}>
						<div className={Styles.productTitle}>
							{props.productSpace.featured && <Star />} <strong>{props.productSpace.title}</strong>
						</div>
						<span>{props.productSpace.description}</span>
						{props.productSpace.isPromo && props.productSpace.promoPrice ? (
							<span className={Styles.promoPrice}>
								{badge} {props.productSpace.promoPrice}
								<i>
									{badge} {props.productSpace.price}
								</i>
							</span>
						) : (
							<span>
								{badge} {props.productSpace.price}
							</span>
						)}
						{!props.showcaseMode && (
							<Button
								type='button'
								variant='contained'
								color='primary'
								className={Styles.addToCart}>
								<ShoppingCart />
								{lang.components.products.cart}
							</Button>
						)}
					</div>
				</div>
			)}
		</div>
	)
}

export default ProductCard
