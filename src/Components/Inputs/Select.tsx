// REACT
import React, { ChangeEvent } from 'react'

// ESTILOS
import Styles from './Inputs.module.scss'

// ICONOS
import ExpandMore from '@material-ui/icons/ExpandMore'

// PROPIEDADES
interface InputProps {
	onWrite?: (data: InputData) => unknown
	disableFirst?: boolean
	defaultValue?: string
	className?: string
	icon?: JSX.Element
	required?: boolean
	data: string[]
	id: string
}

const Select: React.FC<InputProps> = (props: InputProps) => {
	// ENVIAR DATOS
	const sendData = (ev: ChangeEvent<HTMLSelectElement>) => {
		const value: string = ev.target.value

		// ENVIAR
		if (props.onWrite)
			props.onWrite({
				name: props.id,
				value,
			})
	}

	return (
		<div className={Styles.select}>
			<label htmlFor={props.id}>{props.icon}</label>
			<select
				defaultValue={props.defaultValue}
				id={props.id}
				onChange={sendData}
				required={props.required}>
				{props.data.map((opt: string, key: number) => (
					<option
						key={key}
						disabled={key === 0 ? props.disableFirst : false}
						hidden={key === 0 ? props.disableFirst : false}>
						{opt}
					</option>
				))}
			</select>
			<ExpandMore />
		</div>
	)
}

export default Select
