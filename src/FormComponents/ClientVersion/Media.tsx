// REACT
import React, { useContext } from 'react'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

interface FormMediaProps {
	isVideo?: boolean
}
const FormMedia: React.FC<FormMediaProps> = (eProps: FormMediaProps) => {
	// FORM PROPS
	const props = useContext(FormContext)

	return (
		<a
			className={Styles.image}
			href={props.href || '#playMedia'}
			title={props.href || '#'}
			target={props.href ? '_blank' : '_self'}
			rel='noopener noreferrer'>
			{eProps.isVideo ? (
				<video src={props.src} controls />
			) : (
				<img src={props.src} alt={props.alt} />
			)}
			<i>{props.alt}</i>
		</a>
	)
}

export default FormMedia
