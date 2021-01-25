// REACT
import React, { useState, ChangeEvent } from 'react'

// ESTILOS
import Styles from './Inputs.module.scss'

// ICONOS
import Visibility from '@material-ui/icons/Visibility'
import VisibilityOff from '@material-ui/icons/VisibilityOff'

// PROPIEDADES
interface InputProps {
	onWrite?: (data: InputData) => unknown
	autoComplete?: string
	onClick?: EmptyFunction
	placeholder: string
	icon?: JSX.Element
	className?: string
	required?: boolean
	readonly?: boolean
	defValue?: string
	color?: string
	value?: string
	type: string
	id: string
}

const Input: React.FC<InputProps> = (props: InputProps) => {
	// ESTADO
	const [visible, setVisible] = useState<boolean>(false)

	// CAMBIAR ICONO
	const changeVisible = () => setVisible(!visible)

	// ENVIAR DATOS
	const sendData = (ev: ChangeEvent<HTMLInputElement>) => {
		const value: string | number =
			props.type === 'phone' ? parseInt(ev.target.value, 10) : ev.target.value.trim()

		if (props.onWrite)
			props.onWrite({
				name: props.id,
				value,
			})
	}

	return (
		<div className={`${Styles.container} ${props.className}`}>
			<label aria-label={props.placeholder} htmlFor={props.id}>
				{props.icon}
			</label>
			{props.type === 'password' && (
				<div onClick={changeVisible}>{!visible ? <Visibility /> : <VisibilityOff />}</div>
			)}
			<input
				value={props.readonly ? props.value || '' : undefined}
				defaultValue={props.defValue}
				readOnly={props.readonly}
				style={{ background: props.color, cursor: props.readonly ? 'pointer' : undefined }}
				id={props.id}
				placeholder={props.placeholder}
				onChange={sendData}
				className={Styles.input}
				type={props.type === 'password' ? (visible ? 'text' : 'password') : props.type}
				autoComplete={props.autoComplete}
				onClick={props.onClick}
				required={props.required}
			/>
		</div>
	)
}

export default Input
