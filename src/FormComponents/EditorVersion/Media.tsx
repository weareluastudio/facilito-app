// REACT
import React, { useState, useContext } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// ICONOS
import SlideshowRounded from '@material-ui/icons/SlideshowRounded'
import ImageOutlined from '@material-ui/icons/ImageOutlined'
import Close from '@material-ui/icons/Close'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'
import savePicture from 'Utils/Storage'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import Snackbar from '@material-ui/core/Snackbar'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

// PROPIEDADES
interface FormMediaProps {
	isVideo?: boolean
}

const FormMedia: React.FC<FormMediaProps> = (eProps: FormMediaProps) => {
	//  STRINGS, USER Y COMPANY
	const company = useCompany()
	const lang = useStrings()

	// PROPS
	const props = useContext(FormContext)

	// ESTADO
	const [currentImage, setCurrentImage] = useState<string | null>(props.src || null)
	const [openSnack, setOpenSnack] = useState<boolean>(false)

	// LEER ARCHIVO
	const readFile = (ev: React.ChangeEvent) => {
		// ARCHIVOS
		const inp = ev.target as HTMLInputElement
		const files = inp.files

		// LEER
		if (files && files[0]) {
			// ALERTA
			window.Alert({
				...lang.newForm.loadImage,
				type: 'window',
				fixed: true,
			})

			// SUBIR A CLOUD
			if (company?.id)
				savePicture(files[0], company?.id, props.id, `forms/${props.formId}`)
					.then((src: string) => {
						if (src) {
							window.hideAlert()
							setOpenSnack(true)
							props.onFile && props.onFile(src)
							setCurrentImage(src)
						}
					})
					.catch(() => window.Alert({ ...lang.newForm.uploadError, type: 'error' }))
		}
		inp.value = ''
	}

	// CERRAR SNACK
	const handleClose = (_event: React.SyntheticEvent<unknown, Event>, reason?: string) => {
		if (reason === 'clickaway') return
		setOpenSnack(false)
	}

	// ELIMINAR
	const removeImage = () => setCurrentImage(null)

	return (
		<>
			{currentImage !== null && !props.preview && (
				<IconButton className={Styles.removeImage} onClick={removeImage}>
					<Close />
				</IconButton>
			)}
			<label
				className={Styles.mediaLabel}
				htmlFor={`${props.name}_${props.id}`}
				style={{ border: currentImage !== null ? 'none' : '4px dashed #999' }}>
				{currentImage !== null ? (
					!eProps.isVideo ? (
						<img src={currentImage} alt='Uploaded' />
					) : (
						<video src={currentImage} controls />
					)
				) : (
					<>
						{eProps.isVideo ? <SlideshowRounded /> : <ImageOutlined />}
						<p>{lang.components.media.label}</p>
					</>
				)}
			</label>
			<input
				onChange={readFile}
				style={{ display: 'none' }}
				id={`${props.name}_${props.id}`}
				type='file'
				multiple={false}
				accept={eProps.isVideo ? 'video/mp4,video/x-m4v,video/*' : 'image/*'}
			/>
			<input
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				defaultValue={props.alt}
				placeholder={
					eProps.isVideo ? lang.components.placeholder.video : lang.components.placeholder.image
				}
				onChange={props.onWrite && props.onWrite('alt')}
				id={`${props.name}_helper_${props.id}`}
			/>
			<input
				aria-label='Href'
				className={`${Styles.label} ${Styles.helper}`}
				defaultValue={props.href}
				style={{ color: 'var(--blue)' }}
				placeholder={
					eProps.isVideo
						? lang.components.placeholder.videoHref
						: lang.components.placeholder.imageHref
				}
				onChange={props.onWrite && props.onWrite('href')}
				id={`${props.name}_href_${props.id}`}
			/>

			<Snackbar
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'right',
				}}
				open={openSnack}
				autoHideDuration={6000}
				onClose={handleClose}
				message={lang.newForm.loadedImage}
			/>
		</>
	)
}

export default FormMedia
