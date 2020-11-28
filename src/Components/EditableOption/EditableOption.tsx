// REACT
import React, { ChangeEvent, KeyboardEvent } from 'react'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import Input from '@material-ui/core/Input'

// ESTILOS
import Styles from './EditableOption.module.scss'

// ICONOS
import Close from '@material-ui/icons/Close'

export interface EditableOptionProps {
	InputElement?: React.FC<any>
	onChange: (value: string) => any
	onClose: () => any
	onEnter: () => any
	label: string
	id: number
}

const EditableOption: React.FC<EditableOptionProps> = (props: EditableOptionProps) => {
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
		const val: string = inp.value

		// ENVIAR
		props.onChange(val)
	}

	return (
		<div className={Styles.container}>
			{props.InputElement && <props.InputElement color='primary' checked={false} />}
			<Input
				autoFocus
				onKeyDown={onEnter}
				onChange={sendOptionText}
				placeholder={props.label}
				className={Styles.label}
				id={`option_label_${props.id}`}
				inputProps={{ 'aria-label': 'Option' }}
			/>
			<IconButton onClick={props.onClose}>
				<Close />
			</IconButton>
		</div>
	)
}

export default EditableOption
