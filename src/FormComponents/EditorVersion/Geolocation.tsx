// REACT
import React, { useContext, useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// COMPONENTES
import Map from 'Components/Map/Map'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Tooltip from '@material-ui/core/Tooltip'
import Switch from '@material-ui/core/Switch'
import Input from '@material-ui/core/Input'

// HOOKS
import { useStrings } from 'Hooks/Context'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

// ESTADO
interface CustomPlaceString {
	country: string
	city: string
	address: string
}

const Geolocation: React.FC = () => {
	// STRINGS
	const lang = useStrings()

	// FORM PROPS
	const props = useContext(FormContext)

	// ESTADO
	const [customPlace, setCustomPlace] = useState<CustomPlaceString>({
		country: props.label,
		city: props.helper,
		address: props.text,
	})
	const [geoSwitch, setGeoSwitch] = useState<[boolean, boolean]>([
		props.switch_1 || false,
		props.switch_2 || false,
	])

	// GUARDAR LUGAR
	const saveCustomPlace = (ev: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = ev.target
		setCustomPlace((prevPlace: CustomPlaceString) => ({
			...prevPlace,
			[name]: value,
		}))
	}

	// ENVIAR DATOS
	const handleWrite = (prop: keyof BlockComponent) => (ev: React.ChangeEvent<HTMLInputElement>) => {
		if (props.onWrite) props.onWrite(prop)(ev)
		saveCustomPlace(ev)
	}

	// GUARDAR SWITCH
	const handleSwitch = (prop: keyof BlockComponent, index: number) => (
		_ev: React.ChangeEvent<{}>,
		checked: boolean
	) => {
		setGeoSwitch((prevSwitch: [boolean, boolean]) => {
			// CAMBIAR
			const tmpSwitch = [...prevSwitch] as [boolean, boolean]
			tmpSwitch[index] = checked

			// EVITAR DESACTIVAR AMBOS
			if (tmpSwitch[1] && !tmpSwitch[0]) return prevSwitch
			else return tmpSwitch
		})
		props.onChange && props.onChange(prop, checked)
	}

	return (
		<>
			<div className={`${Styles.threeInputs} ${props.preview && Styles.threeInputsPreview}`}>
				<Input
					placeholder={lang.components.geoPlaceholders[0]}
					required
					defaultValue={props.label}
					className={`${Styles.label} ${props.preview && Styles.labelPreview}`}
					id={`${props.name}_${props.id}`}
					name='country'
					inputProps={{ 'aria-label': 'Country' }}
					onChange={handleWrite('label')}
				/>
				<Input
					placeholder={lang.components.geoPlaceholders[1]}
					required
					name='city'
					defaultValue={props.helper}
					className={`${Styles.label} ${props.preview && Styles.labelPreview}`}
					id={`${props.name}_helper_${props.id}`}
					inputProps={{ 'aria-label': 'City' }}
					onChange={handleWrite('helper')}
				/>
				<Input
					placeholder={lang.components.geoPlaceholders[2]}
					required
					name='address'
					defaultValue={props.text}
					className={`${Styles.label} ${props.preview && Styles.labelPreview}`}
					id={`${props.name}_text_${props.id}`}
					inputProps={{ 'aria-label': 'Address' }}
					onChange={handleWrite('text')}
				/>
			</div>
			<Map
				className={props.preview ? Styles.mapPreview : undefined}
				place={`${customPlace.address},${customPlace.city} ${customPlace.country}`}
			/>
			<div className={Styles.requestGeoContainer}>
				<Tooltip title={lang.components.requestGeo} placement='top' arrow>
					<FormControlLabel
						className={`${Styles.requestGeo} ${props.preview ? Styles.requestGeoPreview : ''}`}
						value='start'
						onChange={handleSwitch('switch_1', 0)}
						control={<Switch checked={geoSwitch[0]} color='primary' />}
						label={lang.components.requestGeo}
						labelPlacement='start'
					/>
				</Tooltip>
				<Tooltip title={lang.components.hideGeo} placement='top' arrow>
					<FormControlLabel
						className={`${Styles.requestGeo} ${props.preview ? Styles.requestGeoPreview : ''}`}
						value='start'
						onChange={handleSwitch('switch_2', 1)}
						control={<Switch checked={geoSwitch[1]} color='primary' />}
						label={lang.components.hideGeo}
						labelPlacement='start'
					/>
				</Tooltip>
			</div>
		</>
	)
}

export default Geolocation
