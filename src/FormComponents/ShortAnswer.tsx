// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

// STRINGS
import { useStrings } from 'Hooks/Context'

const ShortAnswer: React.FC<FormInputProps> = (props: FormInputProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<>
			<Input
				placeholder={lang.components.placeholder.short}
				defaultValue={props.label}
				className={Styles.label}
				id={`short_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
				onChange={props.onWrite && props.onWrite('label')}
			/>
			<input
				onChange={props.onWrite && props.onWrite('helper')}
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={lang.components.helper}
				defaultValue={props.helper}
				id={`short_helper_${props.id}`}
			/>
		</>
	)
}

export default ShortAnswer
