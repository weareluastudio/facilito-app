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
	events: AppointmentModel[]
}
export const saveEvents = async (
	companyUrl: string,
	formID: string,
	eventData: AppointmentModel[]
) => {
	// LEER
	const eventDoc = await getEventDoc(companyUrl)
	const eventFormData: { [x: string]: EventFormContainer } | undefined = (
		await eventDoc.get()
	).data()
	if (eventFormData) {
		// LEER EVENTOS
		const events = eventFormData[formID].events || []
		eventData.forEach((event: AppointmentModel) => events.push(event))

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

// ESCUCHAR POR EVENTOS
export const appointmentsListener = async (
	companyUrl: string,
	setAppointments: (events: AppointmentModel[]) => any
) => {
	// LEER
	const eventDoc = await getEventDoc(companyUrl)

	// LISTENER
	return eventDoc.onSnapshot((snap) => {
		// BUSCAR
		const eventCol = snap.data() as { [x: string]: EventFormContainer } | undefined

		if (eventCol) {
			// ENVIAR
			const events: AppointmentModel[] = Object.keys(eventCol)
				.map((key: string) => eventCol[key].events)
				.flat()
				.map((appoint: AppointmentModel) => ({
					...appoint,
					title: '📝 Formulario: ' + appoint.title,
					startDate: parseDate(appoint.startDate),
					endDate: parseDate(appoint.endDate),
				}))
			setAppointments(events)
		}
	})
}

// RENOMBRAR FORMULARIO
export const replaceEventFormURL = async (oldId: string, newId: string, companyUrl: string) => {
	// LEER
	const eventDoc = await getEventDoc(companyUrl)
	if (eventDoc) {
		const eventFormData: { [x: string]: EventFormContainer } | undefined = (
			await eventDoc.get()
		).data()
		if (eventFormData) {
			// LEER Y BORRAR EVENTOS
			const form = { ...eventFormData[oldId] }
			delete eventFormData[oldId]

			// ASIGNAR
			eventFormData[newId] = form

			// GUARDAR
			await eventDoc.set(eventFormData)
		}
	}
}
