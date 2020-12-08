// REACT
import React from 'react'

// ESTILOS
import Styles from './ButtonFacilito.module.scss'

// INTERFACE PROPS
interface SelectFAProps {
	options: SelectOption[]
	defaultValue?: any
	background?: string
	color?: string
	onChange?: any
	width?: string
}

interface SelectOption {
	name: string
	value: any
}

const SelectFA: React.FC<SelectFAProps> = (props: SelectFAProps) => {
	return (
		<div className={Styles.container}>
			<select
				onChange={props.onChange}
				style={{
					color: props.color,
					background: props.background,
					width: props.width,
					height: '42px',
				}}
				className={Styles.select}
				defaultValue={props.defaultValue}>
				{props.options.map((option: SelectOption, key: number) => {
					return (
						<option key={`option_filter_${key}`} value={option.value}>
							{option.name}
						</option>
					)
				})}
			</select>
		</div>
	)
}

export default SelectFA
