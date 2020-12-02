// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

// STRINGS
import { useStrings } from 'Hooks/Context'

const SectionTitle: React.FC<FormInputProps> = (props: FormInputProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<>
			<Input
				required
				placeholder={lang.components.placeholder.title}
				defaultValue={props.label}
				className={`${Styles.label} ${props.preview && Styles.labelPreview} ${
					props.preview && Styles.titlePreview
				}`}
				id={`${props.name}_${props.id}`}
				onChange={props.onWrite && props.onWrite('label')}
				inputProps={{ 'aria-label': 'Answer' }}
			/>
			<input
				required
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={lang.components.titleHelper}
				defaultValue={props.helper}
				id={`${props.name}_helper_${props.id}`}
				onChange={props.onWrite && props.onWrite('helper')}
			/>
		</>
	)
}

export default SectionTitle
