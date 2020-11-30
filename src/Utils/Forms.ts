import { getCollection } from './DB'

// LEER FORMULARIO
const getFormDoc = async (companyUrl: string, id: string) => {
	// LEER
	const formsCol = await getCollection('forms')
	const companyDoc = formsCol.doc(companyUrl)
	const formCol = companyDoc.collection(id)
	const formDoc = formCol.doc('schema')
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
