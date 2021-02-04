// REACT
import React, { FocusEvent } from 'react'

// HOOKS
import { useStrings, useLangCode } from 'Hooks/Context'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL UI PICKERS
import { DatePicker, LocalizationProvider } from '@material-ui/pickers'
import DateFnsAdapter from '@material-ui/pickers/adapter/date-fns'
import esLocale from 'date-fns/locale/es'
import enLocale from 'date-fns/locale/en-US'

// TOOLS
import { hourToString, parseDate } from 'Utils/Tools'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import Select from '@material-ui/core/Select'
import MenuItem from '@material-ui/core/MenuItem'
import TextField from '@material-ui/core/TextField'

interface DateComponent extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
	onBlur?: (ev: FocusEvent) => unknown
	type?: 'number' | 'email' | 'text'
}

const MUIDatePicker = (props: DateComponent) => {
	// STRINGS
	const lang = useStrings()
	const langCode = useLangCode()

	// ENVIAR FECHA
	const onChange = (date: Date | null) => {
		if (props.reservations) {
			if (date) timeAlert(date)
		} else window.Alert({ ...lang.components.date.errorReservation, type: 'error' })
	}

	// DESACTIVAR DIAS
	const disableDates = (day: Date | null) => {
		if (day && props.daysOfWeek) return !props.daysOfWeek[day.getDay()]
		else return true
	}

	// MOSTRAR ALERTA DE HORAS
	const timeAlert = (globalDate: Date) => {
		const timeDuration = (props.duration || 0) / 60
		const times = props.time
			? Math.round(
					(parseDate(props.time[1]).getHours() - parseDate(props.time[0]).getHours()) / timeDuration
			  )
			: 0
		const timeIntervals = Array(times)
			.fill({})
			.map((_e, cIndex: number) => {
				if (props.time) {
					const hour = parseDate(props.time[0]).getHours()
					const index = cIndex + 1
					const startTime = hour + timeDuration * cIndex
					return [startTime, `${startTime}hrs - ${hour + timeDuration * index}hrs`]
				} else return [0, '']
			})

		let currentTime = (timeIntervals[0] ? timeIntervals[0][0] : 0) as number
		const handleHours = (ev: React.ChangeEvent<{ name?: string; value: unknown }>) =>
			(currentTime = ev.target.value as number)

		window.Alert({
			...lang.components.date.clientTime,
			type: 'confirm',
			onConfirm: () => {
				globalDate.setHours(currentTime)
				globalDate.setMinutes(0)
				props.setFieldValue && props.setFieldValue(props.name + '_' + props.id, globalDate)
			},
			customElements: (
				<FormControl fullWidth className={Styles.timeSelect} style={{ marginTop: '10px' }}>
					<InputLabel id='demo-simple-select-label'>
						{lang.components.date.clientTime.title}
					</InputLabel>
					<Select
						onChange={handleHours}
						defaultValue={timeIntervals[0] ? timeIntervals[0][0] : 0}
						labelId='picker-hours-bale'
						id='picker-hours'>
						{timeIntervals.map((interval: (number | string)[], index: number) => (
							<MenuItem value={interval[0]} key={`hour_${index}`}>
								{interval[1]}
							</MenuItem>
						))}
					</Select>
				</FormControl>
			),
		})
	}

	return (
		<>
			<LocalizationProvider
				dateAdapter={DateFnsAdapter}
				locale={langCode === 'es' ? esLocale : enLocale}>
				<DatePicker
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
					// @ts-ignore
					shouldDisableDate={disableDates}
					cancelLabel={lang.components.date.buttons[0]}
					okLabel={lang.components.date.buttons[1]}
					renderInput={(startProps) => <TextField {...startProps} />}
				/>
			</LocalizationProvider>
		</>
	)
}

export default MUIDatePicker
