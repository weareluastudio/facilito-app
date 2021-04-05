// REACT
import React, { useContext } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

// STRINGS
import { useStrings } from 'Hooks/Context'
import FormContext from 'Views/NewForm/Helpers/Context'

// PROPIEDADES DE TEXTO
interface TextComponentProps {
	isLong?: boolean
}

const TextInput: React.FC<TextComponentProps> = (eProps: TextComponentProps) => {
	// STRINGS
	const lang = useStrings()

	// FORM PROPS
	const props = useContext(FormContext)

	return (
		<>
			<Input
				placeholder={
					eProps.isLong ? lang.components.placeholder.long : lang.components.placeholder.short
				}
				required
				defaultValue={props.label}
				className={`${Styles.label} ${props.preview && Styles.labelPreview}`}
				id={`${props.name}_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
				onChange={props.onWrite && props.onWrite('label')}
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
		</>
	)
}

export default TextInput
