// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

const LongAnswer: React.FC<FormInputProps> = (props: FormInputProps) => {
	return (
		<>
			<Input
				placeholder={props.label}
				className={Styles.label}
				id={`long_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
				onChange={props.onWrite ? props.onWrite('label') : undefined}
			/>
			<input
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={props.helper}
				id={`long_helper_${props.id}`}
				onChange={props.onWrite ? props.onWrite('helper') : undefined}
			/>
		</>
	)
}

export default LongAnswer
