import { useEffect } from 'react'
import { AppointmentModel } from '@devexpress/dx-react-scheduler'

// LEER DATOS
export const useAppointments = (cb: (arg0: AppointmentModel[]) => void) => {
	useEffect(() => {
		// FETCH
		const fetchTasks = async () => {
			const tasks: AppointmentModel[] = []
			const appointments: AppointmentModel[] = tasks

			// ACTUALIZAR ESTADOS
			cb(appointments)
			return appointments
		}

		fetchTasks()
	}, [cb])
}
