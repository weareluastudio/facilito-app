import React, { ChangeEvent } from 'react'
// ESTYLOS
import Styles from './StockImages.module.scss'
// ICONOS
import { Delete } from '@material-ui/icons'
// HOOKS
import { useCompany, useSetCompanyCtx, useStrings } from 'Hooks/Context'
// UTILS
import savePicture from 'Utils/Storage'
import { updateBusiness } from 'Utils/Business'

// COMPONENTES

export interface StockImagesProps {
	callback?: any
}

const StockImages: React.FC<StockImagesProps> = (props: StockImagesProps) => {
	// LENGUAJE
	const lang = useStrings()
	const company = useCompany()
	const updateCompany = useSetCompanyCtx()

	// GUARDAR FOTO EN BACKGROUND
	const saveImageGallery = (e: ChangeEvent<HTMLInputElement>) => {
		const tmpBusiness = company
		const files = e.target.files
		if (files && files[0] && company?.id && tmpBusiness) {
			window.Alert({
				title: 'Espera...',
				body: 'Espera mientras se sube la imagen',
				type: 'window',
				fixed: true,
			})
			savePicture(
				files[0],
				company?.id,
				`picture_${tmpBusiness.gallery?.length || 0}`,
				'gallery'
			).then((url: string) => {
				const gallery = tmpBusiness.gallery || []
				gallery.push(url)
				tmpBusiness.gallery = gallery
				updateBusiness(tmpBusiness)
				updateCompany(tmpBusiness)
				props.callback()
			})
		}
		e.target.value = ''
	}
	
	// SETEAR AL BACKGROUND
	const setImageBackground = (pos: number) => () => {
		const tmpBusiness = company
		if (tmpBusiness) {
			const img = tmpBusiness.gallery[pos]
			tmpBusiness.background = 'none'
			tmpBusiness.backgroundImage = img
			updateBusiness(tmpBusiness)
			updateCompany(tmpBusiness)
		}
	}

	return (
		<section className={Styles.container}>
			<div className={Styles.cont_stock}>
				{company?.gallery?.map((url: string, index: number) => {
					return (
						<div className={Styles.cont_img} onClick={setImageBackground(index)}>
							<Delete className={Styles.icon_delete} />
							<img src={url} alt={'picture_' + index} key={`${url}_${index}`} />
						</div>
					)
				})}
			</div>
			<div className={Styles.cont_actions}>
				<label htmlFor='gallery_image'>{lang.create_product.replace_picture}</label>
				<input
					type='file'
					accept='image/*'
					multiple={true}
					id='gallery_image'
					style={{ display: 'none' }}
					onChange={saveImageGallery}
				/>
			</div>
		</section>
	)
}

export default StockImages
