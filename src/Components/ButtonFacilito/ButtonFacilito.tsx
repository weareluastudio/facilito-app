// REACT
import React from 'react'

// ESTILOS
import Styles from './ButtonFacilito.module.scss'

// ICONOS

// COMPONENTES
import { Button } from '@material-ui/core'

// INTERFACE PROPS
interface ButtonFAProps {
	name?: string
	background?: string
	border?: string
	color?: string
	icon?: any
	onClick?: any
	className?: string
	disabled?: boolean
}

const ButtonFA: React.FC<ButtonFAProps> = (props: ButtonFAProps) => {
	return (
		<div className={Styles.container}>
			<Button
				onClick={props.onClick}
				style={{ color: props.color, background: props.background, border: props.border }}
				className={`${Styles.button} ${props.className}`}
				disabled={props.disabled ? props.disabled : false}>
				{props.icon ? props.icon : ''}
				{props.name ? <p style={{ marginLeft: props.icon ? '8px' : '0px' }}>{props.name}</p> : ''}
			</Button>
		</div>
	)
}

export default ButtonFA
