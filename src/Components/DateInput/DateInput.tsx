// REACT
import React, { useState } from 'react'

// DATE
import { KeyboardDatePicker, KeyboardDatePickerProps } from '@material-ui/pickers'

// INTERFACE
interface PickerProps extends Omit<KeyboardDatePickerProps, 'value'> {}

const initialDate = new Date()
const DateInput = (props: PickerProps) => {
	// ESTADO
	// @ts-ignore
	const [selectedDate, handleDateChange] = useState<Date | null>(props.defaultValue || initialDate)

	// ENVIAR TIEMPO
	const sendDate = (date: Date | null) => {
		props.onChange(date)
		handleDateChange(date)
	}

	return (
		<KeyboardDatePicker
			{...props}
			clearable
			value={selectedDate}
			placeholder={initialDate.toLocaleDateString('en-GB')}
			minDate={initialDate}
			onChange={sendDate}
			format='dd/MM/yyyy'
			cancelLabel='Cancelar'
			okLabel='Aceptar'
		/>
	)
}

export default DateInput
