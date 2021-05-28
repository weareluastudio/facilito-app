// REACT
import React, { useContext } from 'react'

// ESTILOS
import Styles from './ProductCard.module.scss'

// MATERIAL
import { useTheme } from '@material-ui/core/styles'
import Button from '@material-ui/core/Button'
import Tooltip from '@material-ui/core/Tooltip'

// ICONS
import ConfirmationNumber from '@material-ui/icons/ConfirmationNumber'
import ExposureZero from '@material-ui/icons/ExposureZero'
import ShoppingCart from '@material-ui/icons/ShoppingCart'
import LocalOffer from '@material-ui/icons/LocalOffer'
import Star from '@material-ui/icons/Star'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'
import FormContext from 'Views/Form/Helpers/Context'

// PROPIEDADES
interface ProductCardProps {
	openBackdropProduct: (product: CurrentProduct) => EmptyFunction
	productSpace: Product | null
	index: number
}

const ProductCard = (props: ProductCardProps) => {
	// CONTEXTO
	const eProps = useContext(FormContext)

	// VERIFICAR SI ES UN PRODUCTO CON CUPÓN
	const thisProductHasCoupon: boolean = props.productSpace
		? eProps.couponProducts.includes(props.productSpace?.sku)
		: false

	// TEMA Y STRINGS
	const theme = useTheme()
	const lang = useStrings()
	const badge = useBadge()

	return (
		<div
			className={`${Styles.container} ${
				props.productSpace?.active === false ||
				(props.productSpace?.count === 0 && props.productSpace?.stockOption === 'lim')
					? Styles.cont_desactive
					: ''
			}`}>
			<div className={Styles.badges}>
				{props.productSpace?.count === 0 && props.productSpace?.stockOption === 'lim' && (
					<Tooltip placement='top' title={lang.components.products.tagsTooltips[0]} arrow>
						<ExposureZero
							className={Styles.zero}
							style={{ background: theme.palette.primary.main }}
						/>
					</Tooltip>
				)}
				{props.productSpace?.isPromo && (
					<Tooltip placement='top' title={lang.components.products.tagsTooltips[1]} arrow>
						<LocalOffer style={{ background: theme.palette.primary.main }} />
					</Tooltip>
				)}
				{thisProductHasCoupon && (
					<Tooltip placement='top' title={lang.components.products.tagsTooltips[2]} arrow>
						<ConfirmationNumber style={{ background: theme.palette.primary.main }} />
					</Tooltip>
				)}
			</div>
			{props.productSpace && (
				<div
					className={Styles.product}
					style={{
						borderColor: theme.palette.primary.main,
					}}
					onClick={props.openBackdropProduct({
						index: props.index,
						product: props.productSpace,
					})}>
					<img src={props.productSpace.picture[0]} alt={props.productSpace.title} />
					<div
						className={Styles.productContent}
						style={{ height: eProps.showcaseMode ? '110px' : '165px' }}>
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
						{!eProps.showcaseMode && props.productSpace?.active && (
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
