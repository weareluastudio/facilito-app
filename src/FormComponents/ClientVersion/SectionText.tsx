// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

interface SectionTextWriteProps extends WriteFormComponent {
	isAnchor?: boolean
}

const SectionText: React.FC<SectionTextWriteProps> = (props: SectionTextWriteProps) => {
	// STRINGS
	const lang = useStrings()

	if (!props.isAnchor)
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
