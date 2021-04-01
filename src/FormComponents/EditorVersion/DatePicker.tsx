// REACT
import React, { useState, useContext } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import FormGroup from '@material-ui/core/FormGroup'
import FormLabel from '@material-ui/core/FormLabel'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import Checkbox from '@material-ui/core/Checkbox'
import Switch from '@material-ui/core/Switch'
import Select from '@material-ui/core/Select'
import Input from '@material-ui/core/Input'

// MATERIAL UI PICKERS
import { LocalizationProvider } from '@material-ui/pickers'
import DateFnsAdapter from '@material-ui/pickers/adapter/date-fns'
import esLocale from 'date-fns/locale/es'

// COMPONENTES
import TimeInput from 'Components/DateInput/TimeInput'

// TOOLS
import { parseDate } from 'Utils/Tools'

// CONTEXTO
import FormContext from 'Views/NewForm/Helpers/Context'

const DatePicker = () => {
	// FORM PROPS
	const props = useContext(FormContext)

	// ESTADOS
	const [days, setDays] = useState<boolean[]>(
		props.daysOfWeek
			? [props.daysOfWeek.every((day: boolean) => day === true), ...props.daysOfWeek]
			: Array(8).fill(false)
	)
	const [duration, setDuration] = useState<number>(props.duration || 0)
	const [intervals, setIntervals] = useState<number>(1)

	// STRINGS
	const lang = useStrings()

	// LLENAR TODOS LOS DIAS
	const setAllDays = (ev: React.ChangeEvent<HTMLInputElement>) => {
		setDays(Array(8).fill(ev.target.checked))
		props.onChange && props.onChange('daysOfWeek', Array(7).fill(ev.target.checked))
	}

	// ENVIAR DURACIÓN
	const handleDuration = (
		ev: React.ChangeEvent<{
			name?: string | undefined
			value: unknown
		}>
	) => {
		const time: number = ev.target.value as number
		props.onChange && props.onChange('duration', time)
		setDuration(time)
	}

	// SELECCIONAR DIA
	const setSelectedDay = (index: number) => (ev: React.ChangeEvent<HTMLInputElement>) => {
		/// COPIAR DIAS
		const daysCopy = [...days]

		// ASIGNAR
		daysCopy[index] = ev.target.checked
		daysCopy[0] = true

		// VALIDAR TODOS
		daysCopy[0] = daysCopy.every((day: boolean) => day === true)

		// ACTUALIZAR
		setDays(daysCopy)
		props.onChange &&
			props.onChange(
				'daysOfWeek',
				daysCopy.filter((_d, index: number) => index > 0)
			)
	}

	// HABILITAR INTERVALOS
	const handleInterval = (_ev: React.ChangeEvent, checked: boolean) => {
		props.onChange && props.onChange('switch_1', checked)
	}

	// ENVIAR TIEMPOS
	const sendTime = (index: keyof BlockComponent) => (date: (Date | null)[]) => {
		if (date[0] && date[1])
			setIntervals(Math.min(Math.abs(date[1].getHours() - date[0].getHours()), 8))
		props.onChange && props.onChange(index, date)
	}

	// ENVIAR DURACIÓN
	const sendComponentField = (field: keyof BlockComponent) => (
		ev: React.ChangeEvent<HTMLInputElement>
	) => props.onChange && props.onChange(field, ev.target.valueAsNumber)

	// ESTADO INICIAL
	const defDates: (Date | null)[] = props.time
		? [
				props.time[0] ? parseDate(props.time[0]) : null,
				props.time[1] ? parseDate(props.time[1]) : null,
		  ]
		: [null, null]

	return (
		<>
			{}
			<Input
				required
				placeholder={lang.components.placeholder.title}
				defaultValue={props.label}
				className={`${Styles.label} ${props.preview && Styles.labelPreview} ${
					props.preview && Styles.titlePreview
				}`}
				id={`${props.name}_${props.id}`}
				onChange={props.onWrite && props.onWrite('label')}
				inputProps={{ 'aria-label': 'Answer' }}
			/>
			<input
				required
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={props.isAnchor ? lang.components.linkHelper : lang.components.titleHelper}
				defaultValue={props.helper}
				style={props.isAnchor ? { color: 'var(--blue)' } : undefined}
				id={`${props.name}_helper_${props.id}`}
				onChange={props.onWrite && props.onWrite(props.isAnchor ? 'href' : 'helper')}
			/>
			{props.active && (
				<>
					<div className={Styles.daysRange}>
						<FormControl component='fieldset'>
							<FormLabel component='legend'>{lang.components.date.title}</FormLabel>
							<FormGroup className={Styles.gridChecks}>
								{lang.components.date.days.map((day: string, key: number) => (
									<FormControlLabel
										key={`days_${key}`}
										control={
											<Checkbox
												checked={days[key]}
												onChange={key === 0 ? setAllDays : setSelectedDay(key)}
												name={day}
												color='primary'
											/>
										}
										label={day}
									/>
								))}
							</FormGroup>
							<FormControlLabel
								value='intervals'
								control={
									<Switch
										defaultChecked={props.switch_1}
										onChange={handleInterval}
										color='primary'
									/>
								}
								label={lang.components.date.interval}
							/>
						</FormControl>
						<div className={Styles.gridInputs}>
							<h3>{lang.components.date.time}</h3>
							<LocalizationProvider dateAdapter={DateFnsAdapter} locale={esLocale}>
								<TimeInput
									minutesStep={0}
									fullWidth
									onDates={sendTime('time')}
									def={defDates}
									className={Styles.dateField}
									InputLabelProps={{
										shrink: true,
									}}
									range
								/>
								<FormControl fullWidth style={{ marginTop: '15px' }}>
									<InputLabel id='label-duration-select'>
										{lang.components.date.rangeTitles[2]}
									</InputLabel>
									<Select
										fullWidth
										labelId='duration-select'
										id='duration-select'
										onChange={handleDuration}
										defaultValue={props.duration || ''}
										value={duration === 0 ? '' : duration}>
										{Array(intervals)
											.fill({})
											.map((_s, index: number) => (
												<MenuItem key={`duration_${index}`} value={60 * (index + 1)}>
													{index + 1}
												</MenuItem>
											))}
									</Select>
								</FormControl>
							</LocalizationProvider>
						</div>
					</div>
					<div className={Styles.dateRow}>
						<h3>{lang.components.date.reservation}</h3>
						<TextField
							id={`${props.name}_reservations_${props.id}`}
							label={lang.components.date.rangeTitles[3]}
							type='number'
							fullWidth
							placeholder='0'
							defaultValue={props.reservations}
							onChange={sendComponentField('reservations')}
							style={{ marginTop: '5px' }}
							className={Styles.dateField}
							InputLabelProps={{
								shrink: true,
							}}
						/>
					</div>
				</>
			)}
		</>
	)
}

export default DatePicker
