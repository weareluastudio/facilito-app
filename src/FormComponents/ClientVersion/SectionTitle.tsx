// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

const SectionTitle: React.FC<WriteFormComponent> = (props: WriteFormComponent) => {
	// STRINGS
	const lang = useStrings()

	return (
		<>
			<h2 className={Styles.title}>{props.label || lang.newForm.defValues.title}</h2>
			<p>{props.helper || lang.newForm.defValues.description}</p>
		</>
	)
}

export default SectionTitle
