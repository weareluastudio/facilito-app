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
	defautlValue?: string
}

const InputForm: React.FC<InputFormProps> = (props: InputFormProps) => {
	return (
		<div className={Styles.container} style={{ width: props.width || '100%' }}>
			<p>{props.name}</p>
			<input placeholder={props.placeholder} onChange={props.onChange} defaultValue={props.defautlValue}/>
		</div>
	)
}

export default InputForm
