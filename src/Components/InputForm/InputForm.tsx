// REACT
import React from 'react'

// ESTILOS
import Styles from './InputForm.module.scss'

// INTERFACE PROPS
interface InputFormProps {
	name: string
	inputName?: string
	placeholder: string
	onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
	width?: string
	defaultValue?: number | string
	type?: string
	value?: string | number
	marginBottom?: string
}

const InputForm: React.FC<InputFormProps> = (props: InputFormProps) => {
	return (
		<div className={Styles.container} style={{ width: props.width || '100%' }}>
			<p style={{ marginBottom: props.marginBottom || '15px' }}>{props.name}</p>
			{props.value ? (
				<input
					key={props.value}
					name={props.inputName}
					type={props.type || 'text'}
					placeholder={props.placeholder}
					onChange={props.onChange}
					value={props.value}
				/>
			) : (
				<input
					type={props.type || 'text'}
					name={props.inputName}
					placeholder={props.placeholder}
					onChange={props.onChange}
					defaultValue={props.defaultValue}
				/>
			)}
		</div>
	)
}

export default InputForm
