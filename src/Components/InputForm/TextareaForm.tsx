// REACT
import React from 'react'

// ESTILOS
import Styles from './InputForm.module.scss'

// INTERFACE PROPS
interface TextareaFormProps {
	name: string
	placeholder: string
	onChange: any
	width?: string
	defautlValue?: string
}

const TextareaForm: React.FC<TextareaFormProps> = (props: TextareaFormProps) => {
	return (
		<div className={Styles.container} style={{ width: props.width || '100%' }}>
			<p>{props.name}</p>
			<textarea placeholder={props.placeholder} onChange={props.onChange} defaultValue={props.defautlValue} />
		</div>
	)
}

export default TextareaForm
