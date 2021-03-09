// REACT
import React, { ChangeEvent, KeyboardEvent, useContext } from 'react'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import Tooltip from '@material-ui/core/Tooltip'
import Input from '@material-ui/core/Input'

// ESTILOS
import Styles from './EditableOption.module.scss'

// ICONOS
import Close from '@material-ui/icons/Close'

// STRINGS
import { useStrings } from 'Hooks/Context'

// TYPES
import { CheckboxProps } from '@material-ui/core/Checkbox/Checkbox'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

export interface EditableOptionProps {
	InputElement?: React.FC<CheckboxProps>
	onChange: (value: string) => unknown
	onClose: EmptyFunction
	onEnter: EmptyFunction
	placeholder: string
	value: string
	id: number
}

const EditableOption: React.FC<EditableOptionProps> = (props: EditableOptionProps) => {
	// STRINGS
	const lang = useStrings()

	// FORM PROPS
	const formProps = useContext(FormContext)

	// EVENTO DE ENTER
	const onEnter = (event: KeyboardEvent) => {
		if (event.key === 'Enter') {
			event.preventDefault()
			props.onEnter()
		}
	}

	// ENVIAR TEXTO DE OPCIÓN
	const sendOptionText = (ev: ChangeEvent) => {
		// INPUT
		const inp = ev.target as HTMLInputElement

		// ENVIAR
		props.onChange(inp.value)
	}

	return (
		<div className={Styles.container}>
			{props.InputElement && <props.InputElement color='primary' checked={false} />}
			<Input
				autoFocus={!formProps.preview}
				onKeyDown={onEnter}
				onChange={sendOptionText}
				value={props.value}
				placeholder={props.placeholder}
				className={`${Styles.input} ${formProps.preview && Styles.optionPreview}`}
				autoComplete='off'
				id={`${formProps.name}_option_${props.id}`}
				inputProps={{ 'aria-label': 'Option' }}
			/>
			{!formProps.preview && (
				<Tooltip title={lang.components.tooltips.delete} arrow placement='left'>
					<IconButton onClick={props.onClose}>
						<Close />
					</IconButton>
				</Tooltip>
			)}
		</div>
	)
}

export default EditableOption
