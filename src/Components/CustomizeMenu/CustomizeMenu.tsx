// REACT
import React, { ChangeEvent, useState } from 'react'

// ESTILOS
import Styles from './CustomizeMenu.module.scss'

// ICONOS
import ImageOutlined from '@material-ui/icons/ImageOutlined'
import ArrowBack from '@material-ui/icons/ArrowBack'
import Palette from '@material-ui/icons/Palette'

// COMPONENTES
import IconButton from '@material-ui/core/IconButton'
import Slider from '@material-ui/core/Slider'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// UTILS
import savePicture from 'Utils/Storage'
import Snackbar from '@material-ui/core/Snackbar'

// PROPIEDADES
interface CustomizeMenuProps {
	onColor: (backString: string) => any
	defaultBackground: string
	onBack: () => any
	id: string
}

const CustomizeMenu = (props: CustomizeMenuProps) => {
	// STRINGS
	const lang = useStrings()
	const company = useCompany()

	// ESTADO
	const [currentImage, setCurrentImage] = useState<string>('')
	const [openSnack, setOpenSnack] = useState<boolean>(false)
	const splits: string = (props.defaultBackground || '').startsWith('transparent linear-gradient')
		? ''
		: props.defaultBackground

	// OBTENER COLORES
	const splitColors: () => [string, string, string] = () => {
		if ((props.defaultBackground || '').startsWith('transparent linear-gradient')) {
			const firstColor: string = props.defaultBackground.slice(36, 43)
			const secondColor: string = props.defaultBackground.slice(48, 55)
			const degrees: string = props.defaultBackground.slice(28, 31)
			return [firstColor, secondColor, degrees]
		} else return ['#346898', '#511F73', '042']
	}
	const defColors: [string, string, string] = splitColors()

	// CAMBIAR COLORES
	const changeColors = (index: number) => (ev: ChangeEvent<HTMLInputElement>) => {
		// VALOR
		const value: string = ev.target.value

		// ASIGNAR
		props.onColor(
			`transparent linear-gradient(${defColors[2]}deg, ${index === 0 ? value : defColors[0]} 0%, ${
				index === 1 ? value : defColors[1]
			} 100%) 0% 0% no-repeat padding-box`
		)
	}

	// CAMBIAR INCLINACIÓN
	const changeColorDegrees = (_event: any, newValue: number | number[]) => {
		props.onColor(
			`transparent linear-gradient(${String(newValue).padStart(3, '0')}deg, ${defColors[0]} 0%, ${
				defColors[1]
			} 100%) 0% 0% no-repeat padding-box`
		)
	}

	// CERRAR SNACK
	const handleClose = (_event: any, reason?: string) => {
		if (reason === 'clickaway') return
		setOpenSnack(false)
	}

	// LEER ARCHIVO
	const readFile = (ev: ChangeEvent) => {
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
			if (company?.url)
				savePicture(files[0], company?.url, props.id + '_background', 'forms').then(
					(src: string) => {
						if (src) {
							window.hideAlert()
							setOpenSnack(true)
							props.onColor(src)
							setCurrentImage(src)
						}
					}
				)
		}
		inp.value = ''
	}

	return (
		<div className={Styles.container}>
			<IconButton onClick={props.onBack}>
				<ArrowBack />
			</IconButton>
			<h2>
				<Palette /> {lang.customize.title}
			</h2>
			<h3>{lang.customize.back}</h3>
			<div className={Styles.colors}>
				<p>{lang.customize.gradient}</p>
				<div>
					<input
						type='color'
						value={defColors[0]}
						onChange={changeColors(0)}
						className={Styles.colorInp}
					/>
					<input
						type='color'
						value={defColors[1]}
						onChange={changeColors(1)}
						className={Styles.colorInp}
					/>
					<div className={Styles.degrees}>
						<span>{lang.customize.degrees}</span>
						<Slider
							value={parseInt(defColors[2])}
							onChange={changeColorDegrees}
							marks
							min={0}
							max={360}
							aria-labelledby='degrees-slider'
							valueLabelDisplay='auto'
						/>
					</div>
				</div>
			</div>
			<div className={Styles.image}>
				<p>{lang.customize.image}</p>
				<div>
					<label htmlFor='formBackground'>
						{splits.length > 0 ? (
							<img src={currentImage.length ? currentImage : splits} alt='formBack' />
						) : (
							<ImageOutlined />
						)}
					</label>
					<input
						type='file'
						id='formBackground'
						accept='image/*'
						multiple={false}
						style={{ display: 'none' }}
						onChange={readFile}
					/>
					<span>{lang.customize.imageHelp}</span>
				</div>
			</div>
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
		</div>
	)
}

export default CustomizeMenu
