// REACT
import React, { useContext, useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import { useTheme } from '@material-ui/core/styles'
import Button from '@material-ui/core/Button'
import Input from '@material-ui/core/Input'

// COMPONENTES
import EditableOption, { EditableOptionProps } from 'Components/EditableOption/EditableOption'

// HOOKS
import { useStrings } from 'Hooks/Context'

// ICONOS
import Add from '@material-ui/icons/Add'

// TYPES
import { CheckboxProps } from '@material-ui/core/Checkbox'
import { RadioProps } from '@material-ui/core/Radio'
import FormContext from 'Views/NewForm/Helpers/Context'

// PROPIEDADES
interface MultipleOptionsProps {
	InputElement?: React.FC<CheckboxProps | RadioProps>
}

// OPTION INITIAL
const initialOption: EditableOptionProps = {
	onChange: () => {},
	onClose: () => {},
	onEnter: () => {},
	placeholder: '',
	value: '',
	id: 0,
}

//	FILTRAR
const getFilteredValues: (optionsList: EditableOptionProps[]) => string[] = (
	optionsList: EditableOptionProps[]
) => [...optionsList].map((option: EditableOptionProps) => (option || { ...initialOption }).value)
const cleanEmptys = (optionsList: EditableOptionProps[]) => [...optionsList].filter(Boolean)

const FormMultipleOptions: React.FC<MultipleOptionsProps> = (eProps: MultipleOptionsProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// FORM PROPS
	const props = useContext(FormContext)

	// ESTADO
	const [optionsList, setOptionsList] = useState<EditableOptionProps[]>(
		props.values
			? props.values?.map((defVal: string, id: number) => ({
					...initialOption,
					value: defVal,
					id,
			  }))
			: [{ ...initialOption }]
	)

	// AGREGAR OPCIÓN
	const addOption = (index: number) => () => {
		// CREAR NUEVO
		const optionsCopy = [...optionsList]
		const last: EditableOptionProps = optionsCopy[index] || { ...initialOption }
		const newOption: EditableOptionProps = { ...last, value: '', id: last.id + 1 }

		// AGREGAR
		optionsCopy.splice(index + 1, 0, newOption)

		// ACTUALIZAR
		setOptionsList(cleanEmptys(optionsCopy))
		props.onAddValue && props.onAddValue('values')(getFilteredValues(optionsCopy))
	}

	// ELIMINAR OPCIÓN
	const removeOption = (key: number) => () => {
		// ASIGNAR
		const optionsCopy = [...optionsList].filter(
			(_option: EditableOptionProps, index: number) => index !== key
		)

		// ACTUALIZAR
		setOptionsList(cleanEmptys(optionsCopy))
		props.onAddValue && props.onAddValue('values')(getFilteredValues(optionsCopy))
	}

	// ACTUALIZAR
	const sendValues = (key: number) => (value: string) => {
		// ASIGNAR
		const optionsCopy = [...optionsList]
		const tmpElm = optionsCopy[key] || { ...initialOption }
		tmpElm.value = value
		optionsCopy[key] = tmpElm

		// ACTUALIZAR
		setOptionsList(cleanEmptys(optionsCopy))
		props.onAddValue && props.onAddValue('values')(getFilteredValues(optionsCopy))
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
				style={{ height: '35px' }}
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
						InputElement={eProps.InputElement}
						id={key}
						key={`${props.name}_item_${props.id}_${key}`}
						placeholder={lang.components.option.label + ' ' + (key + 1)}
						onEnter={addOption(key)}
						value={selectProps.value}
						onClose={removeOption(key)}
						onChange={sendValues(key)}
					/>
				))}
			</div>
			{!props.preview && (
				<Button
					style={{ background: theme.palette.info.main }}
					onClick={addOption(optionsList.length - 1)}>
					<Add /> {lang.components.option.btn}
				</Button>
			)}
		</>
	)
}

export default FormMultipleOptions
