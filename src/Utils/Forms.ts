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
const saveForm = async (companyUrl: string, id: string, form: Form) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id)

	// GUARDAR
	formDoc.set(form)
}

export default saveForm

// GUARDAR FORMULARIO
export const saveFormAnswer = async (companyUrl: string, id: string, form: any) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id, 'answers')
	const formData = (await formDoc.get()).data() || ({ data: [], dates: [] } as FormAnswer)

	// AGREGAR
	formData.data.push(form)

	// GUARDAR
	await formDoc.set(formData)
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
	formDoc.set({ public: true }, { merge: true })
}

// ANULAR PUBLICACIÓN FORMULARIO
export const unPublishForm = async (companyUrl: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id)

	// GUARDAR
	formDoc.set({ public: false }, { merge: true })
}

// LEER RESPUESTAS FORMULARIO
export const readFormAnswer = async (companyUrl: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyUrl, id, 'answers')
	const formData = (await formDoc.get()).data() as FormAnswer
	const result: FormAnswer = { data: [], dates: [] }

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
		console.log("dataTMP", snap.data())
		data(dataTmp)
	})
	
}
