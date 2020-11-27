// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import RadioGroup from '@material-ui/core/RadioGroup'
import Button from '@material-ui/core/Button'
import Input from '@material-ui/core/Input'

// COMPONENTES
import EditableRadio, { EditableRadioProps } from 'Components/EditableRadio/EditableRadio'

// HOOKS
import { useStrings } from 'Hooks/Context'

// ICONOS
import Add from '@material-ui/icons/Add'

const FormOptions: React.FC<BlockComponent> = (props: BlockComponent) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [radiosList, setRadiosList] = useState<EditableRadioProps[]>([
		{
			onClose: () => {},
			label: '',
			id: 0,
		},
	])

	// ELIMINAR
	const removeRadio = (index: number) => () => {
		// COPIA
		const radiosCopy = [...radiosList]
		const radiosFilter = radiosCopy.filter((radio: EditableRadioProps) => radio.id !== index)

		// ACTUALIZAR
		setRadiosList(radiosFilter)
	}

	// AGREGAR MAS
	const addRadio = () => {
		// COPIA
		const radiosCopy = [...radiosList]
		const last = radiosCopy[radiosCopy.length - 1].id + 1

		// AGREGAR ID
		radiosCopy.push({
			label: '',
			onClose: () => {},
			id: last,
		})

		// ACTUALIZAR
		setRadiosList(radiosCopy)
	}

	return (
		<>
			<Input
				placeholder={props.label}
				className={Styles.label}
				id={`options_label_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
			/>

			<RadioGroup
				className={Styles.radios}
				aria-label={`radios_${props.id}`}
				name={`radios_group_${props.id}`}>
				{radiosList.map((radioProps: EditableRadioProps, key: number) => (
					<EditableRadio
						{...radioProps}
						key={`radio_item_${props.id}_${radioProps.id}`}
						label={lang.components.radio.label + ' ' + (key + 1)}
						onClose={removeRadio(radioProps.id)}
					/>
				))}
			</RadioGroup>
			<Button onClick={addRadio}>
				<Add /> {lang.components.radio.btn}
			</Button>
		</>
	)
}

export default FormOptions
