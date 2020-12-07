// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

const FormMedia: React.FC<WriteFormComponent> = (props: WriteFormComponent) => {
	return (
		<a
			className={Styles.image}
			href={props.href || '#'}
			title={props.href || '#'}
			target={props.href ? '_blank' : '_self'}
			rel='noopener noreferrer'>
			{props.isVideo ? <video src={props.src} controls /> : <img src={props.src} alt={props.alt} />}
			<i>{props.alt}</i>
		</a>
	)
}

export default FormMedia
