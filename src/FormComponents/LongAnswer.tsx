// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

// STRINGS
import { useStrings } from 'Hooks/Context'

const LongAnswer: React.FC<FormInputProps> = (props: FormInputProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<>
			<Input
				placeholder={lang.components.placeholder.long}
				defaultValue={props.label}
				className={`${Styles.label} ${props.preview && Styles.labelPreview}`}
				id={`long_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
				onChange={props.onWrite && props.onWrite('label')}
			/>

			{props.required && props.preview && <span className={Styles.requiredSpan}>＊</span>}
			<input
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={lang.components.helper}
				defaultValue={props.helper}
				id={`long_helper_${props.id}`}
				onChange={props.onWrite && props.onWrite('helper')}
			/>
		</>
	)
}

export default LongAnswer
