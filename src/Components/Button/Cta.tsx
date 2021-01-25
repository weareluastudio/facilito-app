// REACT
import React, { MouseEvent, useState } from 'react'

// ESTILOS
import Styles from './Button.module.scss'

// MATERIAL
import Button from '@material-ui/core/Button'

// PROPIEDADES
interface ButtonProps {
	onClick?: (ev: MouseEvent, unlock?: EmptyFunction) => unknown
	type?: 'submit' | 'reset' | 'button'
	className?: string
	icon?: JSX.Element
	prevent?: boolean
	text: string
}

const CTAButton: React.FC<ButtonProps> = (props: ButtonProps) => {
	// ESTADO
	const [disabled, setDisabled] = useState<boolean>()

	// BLOQUEAR BOTÓN
	const preventClick = (ev: MouseEvent) => {
		// DESBLOQUEAR
		const unlock = () => setDisabled(false)

		// LLAMAR
		if (props.onClick) props.onClick(ev, unlock)
	}

	// BLOQUEAR
	const disableButton = () => {
		if (!props.prevent && !disabled) setDisabled(true)
	}

	return (
		<Button
			disabled={disabled}
			onAnimationEnd={disableButton}
			className={`${Styles.button} ${props.className}`}
			onClick={preventClick}
			type={props.type || 'submit'}>
			{props.icon}
			{props.text}
		</Button>
	)
}

export default CTAButton
