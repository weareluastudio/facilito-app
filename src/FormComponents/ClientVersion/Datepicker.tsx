// REACT
import React, { FocusEvent, useRef } from 'react'

// HOOKS
import { useStrings, useLangCode } from 'Hooks/Context'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL UI PICKERS 
import {
	MobileDatePicker,
	LocalizationProvider,
	DateRangePicker,
	DateRangeDelimiter,
} from '@material-ui/pickers'
import DateFnsAdapter from '@material-ui/pickers/adapter/date-fns'
import esLocale from 'date-fns/locale/es'
import enLocale from 'date-fns/locale/en-US'

// MATERIAL
import { MuiTextFieldProps } from '@material-ui/pickers/_shared/PureDateInput'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'

// TOOLS
import { hourToString, parseDate } from 'Utils/Tools'

interface DateComponent extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
	onBlur?: (ev: FocusEvent) => unknown
	type?: 'number' | 'email' | 'text'
}

const MUIDatePicker = (props: DateComponent) => {
	// STRINGS
	const lang = useStrings()
	const langCode = useLangCode()

	// REFERENCIAS
	const dateRef: React.MutableRefObject<(Date | null)[]> = useRef([null, null])

	// ENVIAR FECHA
	const onChange = (date: Date | null) => {
		if (props.reservations) {
			if (date) dateRef.current = [date]
		} else window.Alert({ ...lang.components.date.errorReservation, type: 'error' })
	}

	// ENVIAR FECHAS
	const onChangeInterval = (dates: (Date | null)[]) => {
		if (props.reservations) {
			if (dates.every((date: Date | null) => date !== null && date !== undefined))
				dateRef.current = dates
		} else window.Alert({ ...lang.components.date.errorReservation, type: 'error' })
	}

	// DESACTIVAR DIAS
	const disableDates = (day: Date | null) => {
		if (day && props.daysOfWeek) return !props.daysOfWeek[day.getDay()]
		else return true
	}

	// MOSTRAR ALERTA DE HORAS
	const { duration, time, setFieldValue, id, name } = props
	const timeAlert = () => {
		// CALCULAR INTERVALOS
		const timeDuration = (duration || 0) / 60
		const times = time
			? Math.round((parseDate(time[1]).getHours() - parseDate(time[0]).getHours()) / timeDuration)
			: 0
		const timeIntervals = Array(times)
			.fill({})
			.map((_e, cIndex: number) => {
				if (time) {
					const hour = parseDate(time[0]).getHours()
					const index = cIndex + 1
					const startTime = hour + timeDuration * cIndex
					return [startTime, `${startTime}hrs - ${hour + timeDuration * index}hrs`]
				} else return [0, '']
			})

		// TIEMPO POR DEFECTO
		let currentTime = (timeIntervals[0] ? timeIntervals[0][0] : 0) as number
		const handleHours = (ev: React.ChangeEvent<{ name?: string; value: unknown }>) =>
			(currentTime = ev.target.value as number)

		// ALERTA DE HORARIOS
		window.Alert({
			...lang.components.date.clientTime,
			type: 'confirm',
			cancelBtn: <></>,
			onConfirm: () => {
				dateRef.current.forEach((date: Date | null) => {
					// CONFIGURAR HORAS
					if (date) {
						date.setHours(currentTime)
						date.setMinutes(0)
					}
				})

				// ENVIAR Y REINICIAR
				setFieldValue && setFieldValue(name + '_' + id, dateRef.current)
				dateRef.current = [null, null]
			},
			onHide: () => window.hideAlert(),
			customElements: (
				<FormControl fullWidth className={Styles.timeSelect} style={{ marginTop: '10px' }}>
					<InputLabel id='demo-simple-select-label'>
						{lang.components.date.clientTime.title}
					</InputLabel>
					<Select
						onChange={handleHours}
						defaultValue=''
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

	// TEXTFIELD
	const input = (range: boolean) => (startProps: MuiTextFieldProps, endProps?: MuiTextFieldProps) =>
		!range ? (
			<TextField
				{...startProps}
				className={Styles.textField}
				variant='standard'
				name={props.name + '_' + props.id}
				id={props.name + '_' + props.id}
				helperText={
					props.error
						? props.time
							? lang.components.date.validation
									.replace('{{ from }}', hourToString(props.time[0]))
									.replace('{{ to }}', hourToString(props.time[1]))
							: props.helper
						: props.helper || undefined
				}
			/>
		) : (
			<>
				<TextField
					{...startProps}
					name={props.name + '_' + props.id + '_from'}
					id={props.name + '_' + props.id + '_from'}
					className={Styles.textField}
					variant='standard'
					label={lang.components.date.rangeClient[0]}
					helperText={
						props.error
							? props.time
								? lang.components.date.validation
										.replace('{{ from }}', hourToString(props.time[0]))
										.replace('{{ to }}', hourToString(props.time[1]))
								: props.helper
							: props.helper || undefined
					}
				/>
				<DateRangeDelimiter> - </DateRangeDelimiter>
				<TextField
					{...endProps}
					name={props.name + '_' + props.id + '_to'}
					id={props.name + '_' + props.id + '_to'}
					variant='standard'
					helperText={undefined}
					label={lang.components.date.rangeClient[1]}
					className={Styles.textField}
				/>
			</>
		)

	return (
		<>
			<LocalizationProvider
				dateAdapter={DateFnsAdapter}
				locale={langCode === 'es' ? esLocale : enLocale}>
				{!props.switch_1 ? (
					<MobileDatePicker
						label={
							(props.label ||
								(props.isLong ? lang.newForm.defValues.long : lang.newForm.defValues.short)) +
							(props.required ? '*' : '')
						}
						showToolbar={false}
						value={props.value ? props.value[0] : [null]}
						format={`dd/MM/yyyy ',' hh:mm a`}
						className={Styles.datepicker}
						disablePast
						error={props.error}
						name={props.name + '_' + props.id}
						id={props.name + '_' + props.id}
						onBlur={props.onBlur}
						onChange={onChange}
						onAccept={timeAlert}
						allowKeyboardControl={false}
						// @ts-ignore
						shouldDisableDate={disableDates}
						showDaysOutsideCurrentMonth
						cancelText={lang.components.date.buttons[0]}
						okText={lang.components.date.buttons[1]}
						renderInput={input(false)}
					/>
				) : (
					<>
						<label style={{ fontWeight: 'bold', color: ' #333', fontSize: '1rem' }}>
							{(props.label ||
								(props.isLong ? lang.newForm.defValues.long : lang.newForm.defValues.short)) +
								(props.required ? '*' : '')}
						</label>
						<DateRangePicker
							// @ts-ignore
							value={props.value || [null, null]}
							format={`dd/MM/yyyy ',' hh:mm a`}
							className={Styles.datepicker}
							disablePast
							error={props.error}
							name={props.name + '_' + props.id}
							id={props.name + '_' + props.id}
							onBlur={props.onBlur}
							onAccept={timeAlert}
							onChange={onChangeInterval}
							// @ts-ignore
							shouldDisableDate={disableDates}
							showDaysOutsideCurrentMonth
							showToolbar={false}
							cancelText={lang.components.date.buttons[0]}
							okText={lang.components.date.buttons[1]}
							renderInput={input(true)}
						/>
					</>
				)}
			</LocalizationProvider>
		</>
	)
}

export default MUIDatePicker
