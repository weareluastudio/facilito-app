// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

const ProductSlider: React.FC<WriteFormComponent> = (props: WriteFormComponent) => {
	// STRINGS
	const lang = useStrings()

	return (
		<>
			<h2 className={Styles.title}>{props.label || lang.newForm.defValues.title}</h2>
			<p>{props.helper || lang.newForm.defValues.description}</p>
			<div className={Styles.sliderContainer}>
				<div className={Styles.slider}>
					{props.products?.map((productSpace: Product | null, key: number) =>
						productSpace ? (
							<div className={Styles.product} key={`${props.name}_${props.id}_product_${key}`}>
								<img src={productSpace.picture} alt={productSpace.title} />
								<div className={Styles.productContent}>
									<strong>{productSpace.title}</strong>
									<span>{productSpace.description}</span>
									<span>Q {productSpace.price}</span>
								</div>
							</div>
						) : null
					)}
				</div>
			</div>
		</>
	)
}

export default ProductSlider
