// REACT
import React, { ChangeEvent, useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// ICONOS
import SlideshowRounded from '@material-ui/icons/SlideshowRounded'
import ImageOutlined from '@material-ui/icons/ImageOutlined'
import Close from '@material-ui/icons/Close'

// HOOKS
import { useStrings } from 'Hooks/Context'
import { readMedia } from 'Utils/Tools'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'

// PROPIEDADES
interface FormMediaProps extends FormInputProps {
	isVideo?: boolean
}

const FormMedia: React.FC<FormMediaProps> = (props: FormMediaProps) => {
	//  STRINGS
	const lang = useStrings()

	// ESTADO
	const [currentImage, setCurrentImage] = useState<string | null>(props.src || null)

	// LEER ARCHIVO
	const readFile = (ev: ChangeEvent) => {
		// ARCHIVOS
		const inp = ev.target as HTMLInputElement
		const files = inp.files

		// LEER
		if (files && files[0]) {
			// ENVIAR
			props.onFile && props.onFile(files[0])

			// ACTUALIZAR
			readMedia(files[0]).then((src: string) => setCurrentImage(src))
		}
		inp.value = ''
	}

	// ELIMINAR
	const removeImage = () => setCurrentImage(null)

	return (
		<>
			{currentImage !== null && (
				<IconButton className={Styles.removeImage} onClick={removeImage}>
					<Close />
				</IconButton>
			)}
			<label
				className={Styles.mediaLabel}
				htmlFor={`media_${props.id}`}
				style={{ border: currentImage !== null ? 'none' : '4px dashed #999' }}>
				{currentImage !== null ? (
					<img src={currentImage} alt='Uploaded' />
				) : (
					<>
						{props.isVideo ? <SlideshowRounded /> : <ImageOutlined />}
						<p>{lang.components.media.label}</p>
					</>
				)}
			</label>
			<input
				onChange={readFile}
				style={{ display: 'none' }}
				id={`media_${props.id}`}
				type='file'
				multiple={false}
				accept={props.isVideo ? 'video/mp4,video/x-m4v,video/*' : 'image/*'}
			/>
			<input
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				defaultValue={props.alt}
				placeholder={
					props.isVideo ? lang.components.placeholder.video : lang.components.placeholder.image
				}
				onChange={props.onWrite && props.onWrite('helper')}
				id={`media_helper_${props.id}`}
			/>
		</>
	)
}

export default FormMedia
