import React, { useState, ChangeEvent, useEffect } from 'react'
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
	onBackgroundImage: any 
}

const imagesSplash = [
	'https://images.unsplash.com/photo-1593642634402-b0eb5e2eebc9?ixid=MXwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
	'https://images.unsplash.com/39/lIZrwvbeRuuzqOoWJUEn_Photoaday_CSD%20(1%20of%201)-5.jpg?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
	'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
]

const StockImages: React.FC<StockImagesProps> = (props: StockImagesProps) => {
	const [images, setImages] = useState<string[]>(imagesSplash)

	// LENGUAJE
	const lang = useStrings()
	const company = useCompany()
	const updateCompany = useSetCompanyCtx()

	useEffect(() => {
		if (company && company.gallery) {
			setImages((state) => {
				return [...state, ...company.gallery]
			})
		}
	}, [company])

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
		window.Alert({
			title: 'Quieres cambiar la imagen de portada?',
			body: 'Presiona aceptar para cambiar la imagen.',
			type: 'confirm',
			onConfirm: () => {
				if (tmpBusiness) {
					const img = images[pos]
					tmpBusiness.background = 'none'
					tmpBusiness.backgroundImage = img
					updateBusiness(tmpBusiness)
					updateCompany(tmpBusiness)
					props.onBackgroundImage(img)
				}
			},
		})
	}

	return (
		<section className={Styles.container}>
			<div className={Styles.cont_stock}>
				{images.map((url: string, index: number) => {
					return (
						<div className={Styles.cont_img}>
							<Delete className={Styles.icon_delete} />
							<img
								src={url}
								alt={'picture_' + index}
								key={`${url}_${index}`}
								onClick={setImageBackground(index)}
							/>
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
