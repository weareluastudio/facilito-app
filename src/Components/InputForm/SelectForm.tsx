// REACT
import React from 'react'

// ESTILOS
import Styles from './InputForm.module.scss'

// INTERFACE PROPS
interface SelectFormProps {
	name: string
	options: ValueSelect[]
	onChange: any
	width?: string
	defautlValue?: string
	selectDefault?: string
	value?: string
}

interface ValueSelect {
	name: string
	value: string | number
}

const SelectForm: React.FC<SelectFormProps> = (props: SelectFormProps) => {
	return (
		<div className={Styles.container} style={{ width: props.width || '100%' }}>
			<p>{props.name}</p>
			<select onChange={props.onChange} defaultValue={props.defautlValue} value={props.value}>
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
