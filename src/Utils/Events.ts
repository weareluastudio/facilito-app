import { AppointmentModel } from '@devexpress/dx-react-scheduler'
import { getCollection } from './DB'
import { parseDate, sendMail } from './Tools'

// LEER FORMULARIO
const getEventDoc = async (companyID: string, id: string) => {
	// LEER
	const businessCol = await getCollection('business')
	const formDoc = businessCol.doc(companyID).collection('events').doc(id)
	return formDoc
}

// LEER FORMULARIO
export const deleteEventForm = async (companyID: string, id: string) => {
	// LEER
	const businessCol = await getCollection('business')
	const formDoc = businessCol.doc(companyID).collection('events').doc(id)
	return await formDoc.delete()
}

// GUARDAR FORMULARIO
interface EventFormContainer {
	events: CustomAppointment[]
}
export const saveEvents = async (
	companyID: string,
	formID: string,
	eventData: CustomAppointment[]
) => {
	// LEER
	const eventDoc = await getEventDoc(companyID, formID)
	const eventForm = (await eventDoc.get()).data() as EventFormContainer

	// LEER EVENTOS
	const events = eventForm?.events || []
	eventData.forEach((event: CustomAppointment) => events.push(event))

	// GUARDAR
	await eventDoc.set({ events }, { merge: true })
}

// BORRAR EVENTO
export const deleteAppointment = async (
	companyName: string,
	companyEmail: string,
	companyID: string,
	formId: string,
	formData: AppointmentModel
) => {
	// LEER
	const eventDoc = await getEventDoc(companyID, formId)
	const eventFormData = (await eventDoc.get()).data() as EventFormContainer

	if (eventFormData) {
		// BORRAR
		const events = eventFormData.events.filter((appoint: CustomAppointment) => {
			const tmpAppoint = { ...appoint }
			tmpAppoint.startDate = parseDate(appoint.startDate)

			// @ts-ignore
			return tmpAppoint.startDate.getTime() !== formData.startDate.getTime()
		})
		eventFormData.events = events

		// ACTUALIZAR
		await eventDoc.set(eventFormData)

		// ENVIAR CORREO
		await sendMail(
			`<h1> Hola, ${formData.name} </h1><p> Lamentamos informarte que tu cita de ${
				formData.title
			} para el ${formData.startDate.toLocaleString(
				'en-GB'
			)} ha sido cancelada, si no has sido notificado de este cambio, comunicate con ${companyName} <a href="${companyEmail}" alt="${companyEmail}" >${companyEmail}.</a></p><br/><strong>Att: Equipo de Facilito APP.</strong>`,
			'Cita cancelada',
			formData.email
		)
	}
}

// ESCUCHAR POR EVENTOS
export const appointmentsListener = async (
	companyID: string,
	setAppointments: (events: CustomAppointment[]) => unknown
) => {
	// LEER
	const businessCol = await getCollection('business')
	const eventsCol = businessCol.doc(companyID).collection('events')

	// LISTENER
	return eventsCol.onSnapshot((snap) => {
		// BUSCAR
		const forms = snap.docs.map((docs) => docs.data()) as EventFormContainer[]

		if (forms.length > 0) {
			// ENVIAR
			const eventsData: CustomAppointment[] = forms
				.map((form: EventFormContainer) => form.events)
				.flat()
			const events: CustomAppointment[] = eventsData.map((cEvent: CustomAppointment) => ({
				...cEvent,
				title: '📝 Formulario: ' + cEvent.title,
				startDate: parseDate(cEvent.startDate),
				endDate: parseDate(cEvent.endDate),
			}))

			setAppointments(events)
		}
	})
}
