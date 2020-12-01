// REACT
import React, { ChangeEvent, KeyboardEvent } from 'react'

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

export interface EditableOptionProps {
	InputElement?: React.FC<any>
	onChange: (value: string) => any
	onClose: () => any
	onEnter: () => any
	placeholder: string
	defaultValue?: string
	preview?: boolean
	name: string
	id: number
}

const EditableOption: React.FC<EditableOptionProps> = (props: EditableOptionProps) => {
	// STRINGS
	const lang = useStrings()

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
		const val: string = inp.value.trim()

		// ENVIAR
		props.onChange(val)
	}

	return (
		<div className={Styles.container}>
			{props.InputElement && <props.InputElement color='primary' checked={false} />}
			<Input
				autoFocus={!props.preview}
				onKeyDown={onEnter}
				onChange={sendOptionText}
				defaultValue={props.defaultValue}
				placeholder={props.placeholder}
				className={`${props.preview && Styles.optionPreview}`}
				autoComplete='off'
				id={`${props.name}_option_${props.id}`}
				inputProps={{ 'aria-label': 'Option' }}
			/>
			{!props.preview && (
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
