// REACT
import React, { Dispatch, SetStateAction, useState } from 'react'

// MATERIAL/UI
import Paper from '@material-ui/core/Paper'
import Grid from '@material-ui/core/Grid'

// ESTILOS
import './Calendar.scss'

// REACT SCHEDULER
import { ViewState } from '@devexpress/dx-react-scheduler'
import {
	Scheduler,
	MonthView,
	DateNavigator,
	DayView,
	WeekView,
	Toolbar,
	Appointments,
	TodayButton,
	AppointmentTooltip,
	ViewSwitcher,
} from '@devexpress/dx-react-scheduler-material-ui'

// HOOKS
import { useAppointments } from 'Hooks/Appointments'
import { useCompany } from 'Hooks/Context'
import { hourToString } from 'Utils/Tools'

// ICONOS
import AccessTime from '@material-ui/icons/AccessTime'
import Person from '@material-ui/icons/Person'
import Email from '@material-ui/icons/Email'

// TOOLS
import { deleteAppointment } from 'Utils/Events'

// COMPONENTE DE APPOINTMENT
// @ts-ignore
const Appointment = ({ data, style, ...restProps }: Appointments.AppointmentProps) => (
	<Appointments.Appointment
		{...restProps}
		data={data}
		style={{
			...style,
			backgroundColor: data.background,
			borderRadius: '8px',
			padding: '5px',
		}}>
		<strong className='calendar-appoint-title'>{data.title}</strong>
		<span className='calendar-appoint'>
			<AccessTime />
			{hourToString(data.startDate)} <br />
			{hourToString(data.endDate)}
		</span>
	</Appointments.Appointment>
)

const Content = ({ children, appointmentData, ...restProps }: AppointmentTooltip.ContentProps) => (
	<AppointmentTooltip.Content {...restProps} appointmentData={appointmentData}>
		<Grid container alignItems='center' className='calendar-tooltip-userName'>
			<Grid item xs={2}>
				<Person />
			</Grid>
			<Grid item xs={10}>
				<span>{appointmentData?.name}</span>
			</Grid>
		</Grid>
		{appointmentData?.email && (
			<Grid container alignItems='center' className='calendar-tooltip-userName'>
				<Grid item xs={2}>
					<Email />
				</Grid>
				<Grid item xs={10}>
					<span>{appointmentData?.email}</span>
				</Grid>
			</Grid>
		)}
	</AppointmentTooltip.Content>
)

const Header = (companyName?: string, companyEmail?: string, companyURL?: string) => ({
	children,
	appointmentData,
	onHide,
	...restProps
}: AppointmentTooltip.HeaderProps) => {
	// BORRAR EVENTO
	const deleteAppoint = () => {
		if (appointmentData?.id && companyURL && companyName && companyEmail) {
			onHide && onHide()
			deleteAppointment(
				companyName,
				companyEmail,
				companyURL,
				appointmentData?.id.toString(),
				appointmentData
			)
		}
	}

	// COMPONENTE
	return (
		<AppointmentTooltip.Header
			{...restProps}
			onHide={onHide}
			onDeleteButtonClick={deleteAppoint}
			appointmentData={appointmentData}></AppointmentTooltip.Header>
	)
}

const Calendar: React.FC = () => {
	// EMPRESA
	const company = useCompany()

	// ESTADO
	const [appointments, setAppointments]: [
		CustomAppointment[] | undefined,
		Dispatch<SetStateAction<CustomAppointment[] | undefined>>
	] = useState()

	// LEER ACTIVIDADES
	useAppointments(setAppointments, company?.url)

	return (
		<div className='calendar-container'>
			<Paper>
				<Scheduler locale='es-419' data={appointments}>
					<ViewState defaultCurrentViewName='Month' />
					<MonthView displayName='Mes' />
					<WeekView displayName='Semana' />
					<DayView displayName='Dia' />
					<Toolbar />
					<DateNavigator />
					<TodayButton messages={{ today: 'Hoy' }} />
					<ViewSwitcher />
					<Appointments appointmentComponent={Appointment} />
					<AppointmentTooltip
						showCloseButton
						showDeleteButton
						contentComponent={Content}
						headerComponent={Header(
							company?.name,
							company?.users ? company?.users[0] : undefined,
							company?.url
						)}
					/>
				</Scheduler>
			</Paper>
		</div>
	)
}

export default Calendar
