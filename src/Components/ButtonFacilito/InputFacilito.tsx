// REACT
import React from 'react'

// ESTILOS
import Styles from './ButtonFacilito.module.scss'

// INTERFACE PROPS
interface InputFAProps {
    width: string
	placeholder?: string
	icon?: any
	background?: string
	color?: string
	onChange?: any
}

const InputFA: React.FC<InputFAProps> = (props: InputFAProps) => {
	return (
		<div className={Styles.container} style={{width: props.width}}>
			{props.icon ? <div className={Styles.icon_input}>{props.icon}</div> : ''}
			<input
				placeholder={props.placeholder || ''}
				onChange={props.onChange}
				style={{
					color: props.color || '#3C3C3C',
					background: props.background || '#F0F0F0',
					paddingLeft: props.icon ? '50px' : '20px',
				}}
				className={Styles.input}
			/>
		</div>
	)
}

export default InputFA
