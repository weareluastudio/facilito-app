import { getCollection } from './DB'

// LEER FORMULARIO
const getFormDoc = async (companyUrl: string, id: string, doc?: string) => {
	// LEER
	const formsCol = await getCollection('forms')
	const companyDoc = formsCol.doc(companyUrl)
	const formCol = companyDoc.collection(id)
	const formDoc = formCol.doc(doc || 'schema')
	return formDoc
}

// GUARDAR FORMULARIO
const saveForm = async (companyUrl: string, form: Form) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, form.id)

	// GUARDAR
	await formDoc.set(form)
}

export default saveForm

// GUARDAR FORMULARIO
export const saveFormAnswer = async (companyUrl: string, id: string, form: any) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id, 'answers')
	const defForm: FormAnswer = { data: [], dates: [], states: [] }
	const formFrb = (await formDoc.get()).data() as FormAnswer
	const formData = formFrb || defForm

	// AGREGAR
	formData.data.push(form)
	formData.states.push('new')
	formData.dates.push(new Date())

	// GUARDAR
	await formDoc.set(formData)
}

// REMPLAZAR DOC ID
export const replaceFormID = async (
	companyUrl: string,
	oldID: string,
	newID: string,
	form: Form
) => {
	// LEER
	const oldDoc = await getFormDoc(companyUrl, oldID)
	const newDoc = await getFormDoc(companyUrl, newID)

	// BORRAR ANTIGUO
	await oldDoc.delete()

	// AGREGAR NUEVO
	await newDoc.set(form)
}

// GUARDAR FORMULARIO
export const saveFormSendMethods = async (
	companyUrl: string,
	id: string,
	answersConnection: ConnectionMethods
) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id)

	// GUARDAR
	await formDoc.set({ answersConnection }, { merge: true })
}

// LEER FORMULARIO
export const readForm = async (companyUrl: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id)
	const formData = (await formDoc.get()).data() as Form | undefined

	// GUARDAR
	return formData
}

// PUBLICAR FORMULARIO
export const publishForm = async (companyUrl: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id)

	// GUARDAR
	await formDoc.set({ public: true }, { merge: true })
}

// ANULAR PUBLICACIÓN FORMULARIO
export const unPublishForm = async (companyUrl: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id)

	// GUARDAR
	await formDoc.set({ public: false }, { merge: true })
}

// LEER RESPUESTAS FORMULARIO
export const readFormAnswer = async (companyUrl: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id, 'answers')
	const formData = (await formDoc.get()).data() as FormAnswer
	const result: FormAnswer = { data: [], dates: [], states: [] }

	return formData || result
}

// LEER EL FORMULARIO EN TIEMPO REAL
export const listenerFormAnswers = async (
	companyUrl: string,
	id: string,
	data: (form: FormAnswer) => any
) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id, 'answers')
	return formDoc.onSnapshot((snap) => {
		const dataTmp = snap.data() as FormAnswer
		console.log('dataTMP', snap.data())
		data(dataTmp)
	})
}

// ENVIAR MENSAJE A WHATSAPP
export const sendAnswersToWhatsapp = async (
	data: any,
	companyName: string,
	formTitle: string,
	phone?: number
) => {
	// CREAR TEXTO
	const dataAnswers = Object.values(data) as FormAnswerItem[]

	const stringAns: string =
		`*${companyName}*\nFormulario: ${formTitle}\n--------------------\n` +
		dataAnswers
			.map((reqAnswer: FormAnswerItem) => `*${reqAnswer.quest}*:\n${reqAnswer.answer}\n`)
			.join('\n')

	// QUERY STRING
	const qsI = await import('query-string')
	const qs = qsI.default
	const queryString = qs.stringify({
		text: stringAns,
		phone,
	})

	// RETURN
	return queryString
}

// BORRAR FORMULARIO
export const deleteForm = async (companyUrl: string, id: string)=>{
	// LEER
	const formDoc = await getFormDoc(companyUrl, id)
	await formDoc.delete()
}