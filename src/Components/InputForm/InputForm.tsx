// REACT
import React from 'react'

// ESTILOS
import Styles from './InputForm.module.scss'

// INTERFACE PROPS
interface InputFormProps {
	name: string
	placeholder: string
	onChange: any
	width?: string
	defautlValue?: number | string
	type?: string
	value?: string | number
}

const InputForm: React.FC<InputFormProps> = (props: InputFormProps) => {
	return (
		<div className={Styles.container} style={{ width: props.width || '100%' }}>
			<p>{props.name}</p>
			{props.value ? (
				<input
					type={props.type || 'text'}
					placeholder={props.placeholder}
					onChange={props.onChange}
					value={props.value}
				/>
			) : (
				<input
					type={props.type || 'text'}
					placeholder={props.placeholder}
					onChange={props.onChange}
					defaultValue={props.defautlValue}
				/>
			)}
		</div>
	)
}

export default InputForm
