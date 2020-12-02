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
	const formData = (await formDoc.get()).data() || ({ data: [] } as FormAnswer)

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
