// REACT
import React, { useContext } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

// STRINGS
import { useStrings } from 'Hooks/Context'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

interface SectionTextProps {
	isAnchor?: boolean
}

const SectionText: React.FC<SectionTextProps> = (eProps: SectionTextProps) => {
	// STRINGS
	const lang = useStrings()

	// FORM PROPS
	const props = useContext(FormContext)

	return (
		<>
			<Input
				required
				placeholder={
					eProps.isAnchor ? lang.components.placeholder.link : lang.components.placeholder.title
				}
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
				placeholder={eProps.isAnchor ? lang.components.linkHelper : lang.components.titleHelper}
				defaultValue={props.href}
				style={props.isAnchor ? { color: 'var(--blue)' } : undefined}
				id={`${props.name}_helper_${props.id}`}
				onChange={props.onWrite && props.onWrite(eProps.isAnchor ? 'href' : 'helper')}
			/>
		</>
	)
}

export default SectionText
