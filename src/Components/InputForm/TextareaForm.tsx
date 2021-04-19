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
	margin?: string
}

const TextareaForm: React.FC<TextareaFormProps> = (props: TextareaFormProps) => {
	return (
		<div className={Styles.container} style={{ width: props.width || '100%' }}>
			<p style={{margin: props.margin || '0px 0px 15px 0px'}}>{props.name}</p>
			<textarea placeholder={props.placeholder} onChange={props.onChange} defaultValue={props.defautlValue} />
		</div>
	)
}

export default TextareaForm
