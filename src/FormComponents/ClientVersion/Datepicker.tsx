// REACT
import React, { FocusEvent } from 'react'

// HOOKS
import { useStrings, useLangCode } from 'Hooks/Context'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL UI PICKERS
import { DateTimePicker, MuiPickersUtilsProvider } from '@material-ui/pickers'
import DateFnsUtils from '@date-io/date-fns'
import esLocale from 'date-fns/locale/es'
import enLocale from 'date-fns/locale/en-US'

// TOOLS
import { hoursToSeconds, hourToString, parseDate } from 'Utils/Tools'

interface DateComponent extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
	onBlur?: (ev: FocusEvent) => unknown
	type?: 'number' | 'email' | 'text'
}

const DatePicker = (props: DateComponent) => {
	// STRINGS
	const lang = useStrings()
	const langCode = useLangCode()

	// ENVIAR FECHA
	const onChange = (date: Date | null) => {
		// ENVIAR NULO
		const sendNull = () =>
			props.setFieldValue && props.setFieldValue(props.name + '_' + props.id, [null, null])

		// TIEMPOS MÁXIMOS
		const time = props.time ? [parseDate(props.time[0]), parseDate(props.time[1])] : undefined
		if (time) {
			// OBTENER HORAS
			const currentSeconds = hoursToSeconds(date)
			const maxSeconds = [hoursToSeconds(time[0]), hoursToSeconds(time[1])]
			const minutes = date?.getMinutes() || 0

			// CONDICIONES DE TIEMPO
			if (
				currentSeconds > 0 &&
				(minutes === 0 || minutes === 30) &&
				currentSeconds > maxSeconds[0] &&
				currentSeconds < maxSeconds[1]
			) {
				if (props.reservations) {
					props.setFieldValue && props.setFieldValue(props.name + '_' + props.id, [date])
				} else window.Alert({ ...lang.components.date.errorReservation, type: 'error' })
			} else sendNull()
		} else sendNull()
	}

	// DESACTIVAR DIAS
	const disableDates = (day: Date | null) => {
		if (day && props.daysOfWeek) return !props.daysOfWeek[day.getDay()]
		else return true
	}

	return (
		<>
			<MuiPickersUtilsProvider
				utils={DateFnsUtils}
				locale={langCode === 'es' ? esLocale : enLocale}>
				<DateTimePicker
					label={
						(props.label ||
							(props.isLong ? lang.newForm.defValues.long : lang.newForm.defValues.short)) +
						(props.required ? '*' : '')
					}
					value={props.value}
					format={`dd/MM/yyyy ',' hh:mm a`}
					className={Styles.datepicker}
					disablePast
					error={props.error}
					helperText={
						props.error
							? props.time
								? lang.components.date.validation
										.replace('{{ from }}', hourToString(props.time[0]))
										.replace('{{ to }}', hourToString(props.time[1]))
								: props.helper
							: props.helper || undefined
					}
					name={props.name + '_' + props.id}
					id={props.name + '_' + props.id}
					onBlur={props.onBlur}
					onChange={onChange}
					shouldDisableDate={disableDates}
					cancelLabel={lang.components.date.buttons[0]}
					okLabel={lang.components.date.buttons[1]}
					minutesStep={30}
					ampm
				/>
			</MuiPickersUtilsProvider>
		</>
	)
}

export default DatePicker
