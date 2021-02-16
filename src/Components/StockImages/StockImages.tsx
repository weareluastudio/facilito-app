import React from 'react'

// ESTYLOS
import Styles from './StockImages.module.scss'

// ICONOS
import { Delete } from '@material-ui/icons'

// HOOKS
import { useStrings } from 'Hooks/Context'

// COMPONENTES


export interface StockImagesProps {}

const StockImages: React.SFC<StockImagesProps> = () => {

    // LENGUAJE
    const lang = useStrings()

	const fotografies = [
		'https://images.pexels.com/photos/2916324/pexels-photo-2916324.jpeg?auto=compress',
		'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress',
		'https://images.pexels.com/photos/39644/robonaut-machines-dexterous-humanoid-39644.jpeg?auto=compress',
		'https://images.pexels.com/photos/411207/pexels-photo-411207.jpeg?auto=compress',
		'https://images.pexels.com/photos/4065885/pexels-photo-4065885.jpeg?auto=compress',
	]

	return (
		<section className={Styles.container}>
			<div className={Styles.cont_stock}>
				{fotografies.map((url: string, index: number) => {
					return (
						<div className={Styles.cont_img}>
							<Delete className={Styles.icon_delete} />
							<img src={url} alt={'picture_' + index} key={`${url}_${index}`} />
						</div>
					)
				})}
			</div>
			<div className={Styles.cont_actions}>
				<label htmlFor='user_image'>{lang.create_product.replace_picture}</label>
				<input
					type='file'
					accept='image/*'
					multiple={true}
					id='user_image'
					style={{ display: 'none' }}
					onChange={(e: any)=> console.log(e)}
				/>
			</div>
		</section>
	)
}

export default StockImages
