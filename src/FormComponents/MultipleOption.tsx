// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Button from '@material-ui/core/Button'
import Input from '@material-ui/core/Input'

// COMPONENTES
import EditableOption, { EditableOptionProps } from 'Components/EditableOption/EditableOption'

// HOOKS
import { useStrings } from 'Hooks/Context'

// ICONOS
import Add from '@material-ui/icons/Add'

// PROPIEDADES
interface MultipleOptionsProps extends BlockComponent {
	InputElement?: React.FC<any>
}

const FormMultipleOptions: React.FC<MultipleOptionsProps> = (props: MultipleOptionsProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [optionsList, setOptionsList] = useState<EditableOptionProps[]>([
		{
			onClose: () => {},
			onEnter: () => {},
			label: '',
			id: 0,
		},
	])

	// ELIMINAR
	const removeOption = (index: number) => () => {
		// COPIA
		const optionsCopy = [...optionsList]
		const optionsFilter = optionsCopy.filter((option: EditableOptionProps) => option.id !== index)

		// ACTUALIZAR
		setOptionsList(optionsFilter)
	}

	// AGREGAR MAS
	const addOption = () => {
		// COPIA
		const optionsCopy = [...optionsList]
		const last = optionsCopy[optionsCopy.length - 1]
			? optionsCopy[optionsCopy.length - 1].id + 1
			: 0

		// AGREGAR ID
		optionsCopy.push({
			label: '',
			onClose: () => {},
			onEnter: () => {},
			id: last,
		})

		// ACTUALIZAR
		setOptionsList(optionsCopy)
	}

	return (
		<>
			<Input
				placeholder={props.label}
				className={Styles.label}
				id={`options_label_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
			/>

			<div className={Styles.options}>
				{optionsList.map((selectProps: EditableOptionProps, key: number) => (
					<EditableOption
						{...selectProps}
						InputElement={props.InputElement}
						key={`option_item_${props.id}_${selectProps.id}`}
						label={lang.components.option.label + ' ' + (key + 1)}
						onEnter={addOption}
						onClose={removeOption(selectProps.id)}
					/>
				))}
			</div>
			<Button onClick={addOption}>
				<Add /> {lang.components.option.btn}
			</Button>
		</>
	)
}

export default FormMultipleOptions
