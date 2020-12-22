import { AppointmentModel } from '@devexpress/dx-react-scheduler'
import { getCollection } from './DB'
import { parseDate } from './Tools'

// LEER FORMULARIO
const getEventDoc = async (companyUrl: string) => {
	// LEER
	const formsCol = await getCollection('events')
	const companyDoc = formsCol.doc(companyUrl)
	return companyDoc
}

// GUARDAR FORMULARIO
interface EventFormContainer {
	events: CustomAppointment[]
}
export const saveEvents = async (
	companyUrl: string,
	formID: string,
	eventData: CustomAppointment[]
) => {
	// LEER
	const eventDoc = await getEventDoc(companyUrl)
	const eventFormData: { [x: string]: EventFormContainer } | undefined = (
		await eventDoc.get()
	).data()
	if (eventFormData && eventFormData[formID]) {
		// LEER EVENTOS
		const events = eventFormData[formID].events || []
		eventData.forEach((event: CustomAppointment) => events.push(event))

		// ASIGNAR
		eventFormData[formID].events = events

		// GUARDAR
		await eventDoc.set(eventFormData, { merge: true })
	} else
		eventDoc.set({
			[formID]: {
				events: eventData,
			},
		})
}

// BORRAR EVENTO
export const deleteAppointment = async (
	companyURL: string,
	formId: string,
	formData: AppointmentModel
) => {
	// LEER
	const eventDoc = await getEventDoc(companyURL)
	const eventFormData: { [x: string]: EventFormContainer } | undefined = (
		await eventDoc.get()
	).data()

	if (eventFormData) {
		// BORRAR
		const events = eventFormData[formId].events.filter((appoint: CustomAppointment) => {
			const tmpAppoint = { ...appoint }
			tmpAppoint.startDate = parseDate(appoint.startDate)

			// @ts-ignore
			return tmpAppoint.startDate.getTime() !== formData.startDate.getTime()
		})
		eventFormData[formId].events = events

		// ACTUALIZAR
		eventDoc.set(eventFormData)
	}
}

// ESCUCHAR POR EVENTOS
export const appointmentsListener = async (
	companyUrl: string,
	setAppointments: (events: CustomAppointment[]) => any
) => {
	// LEER
	const eventDoc = await getEventDoc(companyUrl)

	// LISTENER
	return eventDoc.onSnapshot((snap) => {
		// BUSCAR
		const eventCol = snap.data() as { [x: string]: EventFormContainer } | undefined

		if (eventCol) {
			// ENVIAR
			const events: CustomAppointment[] = Object.keys(eventCol)
				.map((key: string) => eventCol[key].events)
				.flat()
				.map((appoint: CustomAppointment) => ({
					...appoint,
					title: '📝 Formulario: ' + appoint.title,
					startDate: parseDate(appoint.startDate),
					endDate: parseDate(appoint.endDate),
				}))
			setAppointments(events)
		}
	})
}
