// REACT
import React from 'react'

// ESTILOS
import Styles from './ProductCard.module.scss'

// MATERIAL
import { useTheme } from '@material-ui/core/styles'
import ButtonGroup from '@material-ui/core/ButtonGroup'
import Button from '@material-ui/core/Button'

// PROPIEDADES
interface ProductCardProps {
	productSpace: Product | null
	productsCount: number[]
	badge: string
	index: number
	name: string
	id: number
	openBackdropProduct: (product: CurrentProduct) => () => any
	changeProductCount: (
		index: number,
		add: number,
		extrasCopy?: (Extra | undefined)[][]
	) => () => any
}

const ProductCard = (props: ProductCardProps) => {
	// TEMA
	const theme = useTheme()

	return (
		<div className={Styles.container}>
			{props.productSpace && (
				<div className={Styles.product} style={{ borderColor: theme.palette.primary.main }}>
					<img
						src={props.productSpace.picture}
						alt={props.productSpace.title}
						onClick={props.openBackdropProduct({
							index: props.index,
							product: props.productSpace,
						})}
					/>
					<div className={Styles.productContent}>
						<strong>{props.productSpace.title}</strong>
						<span>{props.productSpace.description}</span>
						{props.productSpace.promoPrice ? (
							<span className={Styles.promoPrice}>
								{props.badge} {props.productSpace.promoPrice}
								<i>
									{props.badge} {props.productSpace.price}
								</i>
							</span>
						) : (
							<span>
								{props.badge} {props.productSpace.price}
							</span>
						)}
					</div>
					<ButtonGroup
						className={Styles.productCounter}
						color='primary'
						aria-label='primary button group'>
						<Button variant='contained' onClick={props.changeProductCount(props.index, -1)}>
							-
						</Button>
						<Button>{props.productsCount[props.index]}</Button>
						<Button variant='contained' onClick={props.changeProductCount(props.index, 1)}>
							+
						</Button>
					</ButtonGroup>
				</div>
			)}
		</div>
	)
}

export default ProductCard
