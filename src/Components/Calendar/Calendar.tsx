// REACT
import React, { Dispatch, SetStateAction, useState } from 'react'

// MATERIAL/UI
import Paper from '@material-ui/core/Paper'

// ESTILOS
import './Calendar.scss'

// REACT SCHEDULER
import { ViewState, AppointmentModel } from '@devexpress/dx-react-scheduler'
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
			{console.log(data.background)}
		</span>
	</Appointments.Appointment>
)

const Calendar: React.FC = () => {
	// EMPRESA
	const company = useCompany()

	// ESTADO
	const [appointments, setAppointments]: [
		AppointmentModel[] | undefined,
		Dispatch<SetStateAction<AppointmentModel[] | undefined>>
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
					<AppointmentTooltip showCloseButton />
				</Scheduler>
			</Paper>
		</div>
	)
}

export default React.memo(Calendar)
