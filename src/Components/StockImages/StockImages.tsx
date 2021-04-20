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
	'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F134.jpg?alt=media&token=9b6faedb-0f26-401e-9c70-7ceb5da32c53',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F3259967.jpg?alt=media&token=7d855da9-89b5-4a3d-add9-58e500cbc9f2',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F3410054.jpg?alt=media&token=a2993d20-95ec-43ff-8454-87cd73d2deb1',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F352.jpg?alt=media&token=ab46b828-6054-4851-9c74-1be8f20a64e7',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F3570129.jpg?alt=media&token=b637554f-54e7-4b53-8c51-dfbae3370646',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F400.jpg?alt=media&token=c4df9ae5-411f-472a-be0d-c0044fb26c6a',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F424.jpg?alt=media&token=dea2a782-ef19-42af-b10c-bdeb14ddc55d',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2F5091285.jpg?alt=media&token=08f6725b-5f6b-4d15-bc3b-c77eaa40ad94',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2Fbuildings-city-downtown-district-with-sun-light.jpg?alt=media&token=a78e80fd-eb4d-4e90-b0ae-00a906d1f94c',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2Fhong-kong-traffic-view.jpg?alt=media&token=a13635ef-0929-4233-abf7-1e38c7804483',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2Flow-angle-view-of-skyscrapers.jpg?alt=media&token=73e33399-7e8f-4fa7-b200-282a98b5304f',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2Fmodern-building-office-and-blue-sky-background.jpg?alt=media&token=db88841c-f98e-45e3-a2db-45c5c7f2a949',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2Fsample-of-velvet-and-velours-textile-various-colors-background.jpg?alt=media&token=3f3c319f-a4ea-4a7c-a036-6afa5bf745d1',
	'https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/wallpapers%2Fskyscrapers-and-buildings-in-manhattan-manhattan-and-new-york-city-architecture.jpg?alt=media&token=9ef4fa83-60e2-486e-a26a-0bc253726718',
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

	// ELIMINAR IMAGEN
	const deleteImg = ()=>{
		window.Alert({
			title: "Eliminar imagen",
			body: "La imagen se eliminara de forma permanente, seguro que quieres eliminarla?",
			type: 'confirm',
			onConfirm: ()=>{
				console.log('Imagen eliminada')
			}
		})
	}

	return (
		<section className={Styles.container}>
			<div className={Styles.cont_stock}>
				{images.map((url: string, index: number) => {
					return (
						<div className={Styles.cont_img}>
							{index >= imagesSplash.length ? <Delete className={Styles.icon_delete} onClick={deleteImg} /> : ''}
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
