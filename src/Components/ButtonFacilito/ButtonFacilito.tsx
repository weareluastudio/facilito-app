// REACT
import React from 'react'

// ESTILOS
import Styles from './ButtonFacilito.module.scss'

// ICONOS

// INTERFACE PROPS
interface ButtonFAProps {
	name: string
}

const ButtonFA: React.FC<ButtonFAProps> = (props: ButtonFAProps) => {
	return (
		<div className={Styles.container}>
			<h1>{props.name}</h1>
		</div>
	)
}

export default ButtonFA
