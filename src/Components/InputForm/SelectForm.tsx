// REACT
import React from 'react'

// ESTILOS
import Styles from './InputForm.module.scss'

// INTERFACE PROPS
interface SelectFormProps {
	inputName?: string
	name: string
	options: ValueSelect[]
	onChange: any
	width?: string
	defautlValue?: string
	selectDefault?: string
	value?: string
	margin?: string
}

interface ValueSelect {
	name: string
	value: string | number
}

const SelectForm: React.FC<SelectFormProps> = (props: SelectFormProps) => {
	return (
		<div className={Styles.container} style={{ width: props.width || '100%' }}>
			<p style={{ margin: props.margin || '' }}>{props.name}</p>
			<select
				name={props.inputName}
				onChange={props.onChange}
				defaultValue={props.defautlValue}
				value={props.value}>
				{props.selectDefault ? <option value='-'>{props.selectDefault}</option> : ''}
				{props.options.map((option: ValueSelect, index: number) => {
					return (
						<option value={option.value} key={index}>
							{option.name}
						</option>
					)
				})}
			</select>
		</div>
	)
}

export default SelectForm
