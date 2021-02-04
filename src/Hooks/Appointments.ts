import { useEffect } from 'react'
import { appointmentsListener } from 'Utils/Events'

// LEER DATOS
export const useAppointments = (
	setEvents: (events: CustomAppointment[]) => unknown,
	companyID?: string
) => {
	useEffect(() => {
		// LISTENER
		let listener: EmptyFunction | null = null

		// VERIFICAR EMPRESA
		if (companyID) appointmentsListener(companyID, setEvents).then((listen) => (listener = listen))

		// LIMPIAR LISTENER
		return () => {
			if (listener) listener()
		}
	}, [companyID, setEvents])
}
