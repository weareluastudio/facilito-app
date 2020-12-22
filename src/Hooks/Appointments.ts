import { useEffect } from 'react'
import { appointmentsListener } from 'Utils/Events'

// LEER DATOS
export const useAppointments = (
	setEvents: (events: CustomAppointment[]) => any,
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
