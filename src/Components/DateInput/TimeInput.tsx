// REACT
import React, { useState } from 'react'

// PICKERS
import { KeyboardTimePicker, KeyboardTimePickerProps } from '@material-ui/pickers'

// HOOKS
import { useStrings } from 'Hooks/Context'

// INTERFACE
interface PickerProps extends Omit<KeyboardTimePickerProps, 'value' | 'onChange'> {
	[index: string]: unknown
	onDates?: (dates: (Date | null)[]) => unknown
	def?: (Date | null)[]
	range?: boolean
}

const initialDate = new Date()
const TimeInput = (props: PickerProps) => {
	// ESTADO
	const [selectedDate, handleDateChange] = useState<(Date | null)[]>(props.def || [initialDate])

	// STRINGS
	const lang = useStrings()

	// ENVIAR TIEMPO
	const sendDate = (index: number) => (date: Date | null) => {
		// COPIAR
		const dates = [...selectedDate] as (Date | null)[]

		// ASIGNAR
		dates[index] = date
		if (
			index === 1 &&
			dates[1]?.getTime() &&
			dates[0]?.getTime() &&
			dates[1]?.getTime() - dates[0]?.getTime() < 0
		)
			dates[0] = dates[1]
		else if (
			index === 0 &&
			dates[1]?.getTime() &&
			dates[0]?.getTime() &&
			dates[1]?.getTime() - dates[0]?.getTime() < 0
		)
			dates[1] = dates[0]

		// ACTUALIZAR
		props.onDates && props.onDates(dates)
		handleDateChange(dates)
	}

	// ELIMINAR PROPS DE COMPONENTE
	const customProps: PickerProps = {
		...props,
		onDates: undefined,
		def: undefined,
		range: undefined,
	}
	Object.keys(customProps).forEach(
		(key) => customProps[key] === undefined && delete customProps[key]
	)

	return (
		<>
			<KeyboardTimePicker
				{...customProps}
				id={`${props.name}_from_time_${props.id}`}
				placeholder='08:00 AM'
				mask='__:__ _M'
				value={selectedDate[0]}
				onChange={sendDate(0)}
				cancelLabel={lang.components.date.buttons[0]}
				okLabel={lang.components.date.buttons[1]}
				label={lang.components.date.rangeTitles[0]}
			/>
			{props.range && (
				<KeyboardTimePicker
					{...customProps}
					placeholder='08:00 AM'
					mask='__:__ _M'
					value={selectedDate[1]}
					onChange={sendDate(1)}
					cancelLabel={lang.components.date.buttons[0]}
					okLabel={lang.components.date.buttons[1]}
					id={`${props.name}_from_to_${props.id}`}
					label={lang.components.date.rangeTitles[1]}
				/>
			)}
		</>
	)
}

export default TimeInput
