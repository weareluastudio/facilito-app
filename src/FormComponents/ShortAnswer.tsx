// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

const ShortAnswer: React.FC<FormInputProps> = (props: FormInputProps) => {
	return (
		<>
			<Input
				placeholder={props.label}
				className={Styles.label}
				id={`short_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
				onChange={props.onWrite ? props.onWrite('label') : undefined}
			/>
			<input
				onChange={props.onWrite ? props.onWrite('helper') : undefined}
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={props.helper}
				id={`short_helper_${props.id}`}
			/>
		</>
	)
}

export default ShortAnswer
