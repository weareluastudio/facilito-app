import { getCollection } from './DB'

// GUARDAR FORMULARIO
const saveForm = async (companyName: string, id: string, form: Form) => {
	// LEER
	const formsCol = await getCollection('forms')
	const companyDoc = formsCol.doc(companyName)
	const formCol = companyDoc.collection(id)
	const formDoc = formCol.doc('schema')

	// GUARDAR
	formDoc.set(form)
}

export default saveForm

// LEER FORMULARIO
export const readForm = async (companyName: string, id: string) => {
	// LEER
	const formsCol = await getCollection('forms')
	const companyDoc = formsCol.doc(companyName)
	const formCol = companyDoc.collection(id)
	const formDoc = formCol.doc('schema')
	const formData = (await formDoc.get()).data() as Form | undefined

	// GUARDAR
	return formData
}
