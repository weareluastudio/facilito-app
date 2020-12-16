// REACT
import React, { Dispatch, SetStateAction, useState, useCallback } from 'react'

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
	Toolbar,
	Appointments,
	TodayButton,
} from '@devexpress/dx-react-scheduler-material-ui'

// HOOK
import { useAppointments } from 'Hooks/Appointments'

const Calendar: React.FC = () => {
	// ESTADO
	const [appointments, setAppointments]: [
		AppointmentModel[] | undefined,
		Dispatch<SetStateAction<AppointmentModel[] | undefined>>
	] = useState()

	// LEER ACTIVIDADES
	useAppointments(useCallback((aps: AppointmentModel[]) => setAppointments(aps), []))

	return (
		<div className='calendar-container'>
			<Paper>
				<Scheduler locale='es-419' data={appointments}>
					<ViewState />
					<MonthView />
					<Toolbar />
					<DateNavigator />
					<TodayButton messages={{ today: 'Hoy' }} />
					<Appointments />
				</Scheduler>
			</Paper>
		</div>
	)
}

export default React.memo(Calendar)
