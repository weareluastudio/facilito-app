// REACT
import React, { useContext } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'
import FormContext from 'Views/Form/Helpers/Context'

interface SectionTextWriteProps {
	isAnchor?: boolean
}

const SectionText: React.FC<SectionTextWriteProps> = (eProps: SectionTextWriteProps) => {
	// STRINGS
	const lang = useStrings()

	// FORM PROPS
	const props = useContext(FormContext)

	if (!eProps.isAnchor)
		return (
			<>
				<h2 className={Styles.title}>{props.label || lang.newForm.defValues.title}</h2>
				{props.helper && <p>{props.helper}</p>}
			</>
		)
	else
		return (
			<a
				className={Styles.link}
				href={props.href || '#'}
				title={props.label}
				target='_blank'
				rel='noopener noreferrer'>
				{props.label}
			</a>
		)
}

export default SectionText
