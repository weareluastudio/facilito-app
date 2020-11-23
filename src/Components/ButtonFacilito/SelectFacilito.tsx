// REACT
import React from 'react'

// ESTILOS
import Styles from './ButtonFacilito.module.scss'

// COMPONENTES
import { Select } from '@material-ui/core'

// INTERFACE PROPS
interface SelectFAProps {
	name: string
	options: SelectOption[]
	defaultValue?: any
	background?: string
	color?: string
	onChange?: any
}

interface SelectOption {
	name: string
	value: any
}

const SelectFA: React.FC<SelectFAProps> = (props: SelectFAProps) => {
	return (
		<div className={Styles.container}>
			<Select
				onChange={props.onChange}
				style={{ color: props.color, background: props.background }}
				className={Styles.select}
				defaultValue={props.defaultValue}>
				{props.options.map((option: SelectOption) => {
					return <option value={option.value}>{option.name}</option>
				})}
			</Select>
		</div>
	)
}

export default SelectFA
