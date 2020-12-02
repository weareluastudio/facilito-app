// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

const FormMedia: React.FC<WriteFormComponent> = (props: WriteFormComponent) => {
	return (
		<>
			{props.isVideo ? (
				<video className={Styles.image} src={props.src} controls />
			) : (
				<img className={Styles.image} src={props.src} alt={props.alt} />
			)}
			<i>{props.alt}</i>
		</>
	)
}

export default FormMedia
