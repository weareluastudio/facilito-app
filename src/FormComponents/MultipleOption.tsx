// REACT
import React, { MutableRefObject, useRef, useState } from 'react'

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
interface MultipleOptionsProps extends FormInputProps {
	InputElement?: React.FC<any>
}

// FILTRAR
const getFilteredValues = (
	optionsList: EditableOptionProps[],
	valuesRef: MutableRefObject<string[]>
) =>
	optionsList
		.map((refValue: EditableOptionProps) => valuesRef.current[refValue.id])
		.filter((value: string) => value !== undefined)

// OPTION INITIAL
const initialOption: EditableOptionProps = {
	onChange: () => {},
	onClose: () => {},
	onEnter: () => {},
	placeholder: '',
	name: '',
	id: 0,
}

const FormMultipleOptions: React.FC<MultipleOptionsProps> = (props: MultipleOptionsProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [optionsList, setOptionsList] = useState<EditableOptionProps[]>(
		props.values
			? props.values?.map((_val: string, id: number) => ({
					...initialOption,
					id,
			  }))
			: [{ ...initialOption }]
	)

	// REFERENCIAS
	const valuesRef: MutableRefObject<string[]> = useRef(props.values || [''])

	// ELIMINAR
	const removeOption = (index: number) => () => {
		// COPIA
		const optionsCopy = [...optionsList]
		const optionsFilter = optionsCopy.filter((option: EditableOptionProps) => option.id !== index)

		// ACTUALIZAR Y ENVIAR
		if (props.onAddValue) props.onAddValue('values')(getFilteredValues(optionsFilter, valuesRef))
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
			placeholder: '',
			onChange: () => {},
			onClose: () => {},
			onEnter: () => {},
			name: '',
			id: last,
		})

		// ACTUALIZAR Y ENVIAR
		if (props.onAddValue) props.onAddValue('values')(getFilteredValues(optionsCopy, valuesRef))
		setOptionsList(optionsCopy)
	}

	// ENVIAR DATOS
	const sendValues = (index: number) => (value: string) => {
		// ASIGNAR
		valuesRef.current[index] = value

		// ENVIAR
		if (props.onAddValue)
			props.onAddValue('values')(
				valuesRef.current.filter(
					(refValue: string) => refValue !== undefined && refValue.length > 0
				)
			)
	}

	return (
		<>
			<Input
				required
				defaultValue={props.label}
				placeholder={
					props.name === 'checkbox'
						? lang.components.placeholder.checkbox
						: lang.components.placeholder.options
				}
				className={`${Styles.label} ${props.preview && Styles.labelPreview} ${
					props.preview && Styles.titlePreview
				}`}
				id={`${props.name}_label_${props.id}`}
				onChange={props.onWrite && props.onWrite('label')}
				inputProps={{ 'aria-label': 'Answer' }}
			/>

			{props.required && props.preview && <span className={Styles.requiredSpan}>＊</span>}

			<input
				required
				onChange={props.onWrite && props.onWrite('helper')}
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={lang.components.helper}
				defaultValue={props.helper}
				id={`${props.name}_helper_${props.id}`}
			/>

			<div className={`${Styles.options} ${props.preview && Styles.optionsPreview}`}>
				{optionsList.map((selectProps: EditableOptionProps, key: number) => (
					<EditableOption
						{...selectProps}
						InputElement={props.InputElement}
						id={key}
						key={`${props.name}_item_${props.id}_${selectProps.id}_${key}`}
						placeholder={lang.components.option.label + ' ' + (key + 1)}
						onEnter={addOption}
						defaultValue={props.values && props.values[key]}
						onClose={removeOption(selectProps.id)}
						onChange={sendValues(key)}
						preview={props.preview}
						name={props.name}
					/>
				))}
			</div>
			{!props.preview && (
				<Button onClick={addOption}>
					<Add /> {lang.components.option.btn}
				</Button>
			)}
		</>
	)
}

export default FormMultipleOptions
