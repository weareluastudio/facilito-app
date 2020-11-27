// REACT
import React from 'react'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import Input from '@material-ui/core/Input'
import Radio from '@material-ui/core/Radio'

// ESTILOS
import Styles from './EditableRadio.module.scss'

// ICONOS
import Close from '@material-ui/icons/Close'

export interface EditableRadioProps {
	onClose: () => any
	label: string
	id: number
}

const EditableRadio: React.FC<EditableRadioProps> = (props: EditableRadioProps) => {
	return (
		<div className={Styles.container}>
			<Radio color='primary' checked={false} />
			<Input
				placeholder={props.label}
				className={Styles.label}
				id={`radio_label_${props.id}`}
				inputProps={{ 'aria-label': 'Radio' }}
			/>
			<IconButton onClick={props.onClose}>
				<Close />
			</IconButton>
		</div>
	)
}

export default EditableRadio
