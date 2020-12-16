import { useEffect } from 'react'
import { AppointmentModel } from '@devexpress/dx-react-scheduler'
import { appointmentsListener } from 'Utils/Events'

// LEER DATOS
export const useAppointments = (
	setEvents: (events: AppointmentModel[]) => any,
	companyURL?: string
) => {
	useEffect(() => {
		// LISTENER
		let listener: any

		// VERIFICAR EMPRESA
		if (companyURL)
			appointmentsListener(companyURL, setEvents).then((listen) => (listener = listen))

		// LIMPIAR LISTENER
		return () => {
			if (listener) listener()
		}
	}, [companyURL, setEvents])
}
