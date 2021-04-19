// TOOLS
import { getCollection } from './DB'

// LEER FORMULARIO
const getAnswerDoc = async (companyID: string, formID: string) => {
	// LEER
	const businessCol = await getCollection('business')
	const formDoc = businessCol.doc(companyID).collection('answers').doc(formID)
	return formDoc
}

// BORRAR FORMULARIO
export const deleteAnswersForm = async (companyID: string, formID: string) => {
	// LEER
	const businessCol = await getCollection('business')
	const formDoc = businessCol.doc(companyID).collection('answers').doc(formID)
	return await formDoc.delete()
}

// GUARDAR FORMULARIO
export const saveFormAnswer = async (
	companyID: string,
	id: string,
	form: FormAnswerItemContainer
) => {
	// LEER
	const formDoc = await getAnswerDoc(companyID, id)
	const formData = (await formDoc.get()).data() as FormAnswer

	// VALORES POR DEFECTO
	const defAnswers: FormAnswer = { data: [], dates: [], states: [] }
	const answersData = formData || defAnswers

	// AGREGAR
	answersData.data.push(form)
	answersData.states.push(0)
	answersData.dates.push(new Date())

	// GUARDAR
	await formDoc.set({ ...answersData }, { merge: true })
	return answersData.data.length
}

// LEER EL FORMULARIO EN TIEMPO REAL
export const answersListener = async (
	companyID: string,
	id: string,
	data: (form: FormAnswer) => unknown
) => {
	if (companyID.length > 0) {
		// LEER
		const answerDoc = await getAnswerDoc(companyID, id)

		return answerDoc.onSnapshot((snap) => {
			// OBTENER
			const answer = snap.data() as FormAnswer

			// ENVIAR
			if (answer) data(answer)
		})
	}
}

// ACTUALIZAR RESPUESTA
export const updateAnswerState = async (
	index: number,
	newState: number,
	formID?: string,
	companyID?: string
) => {
	if (companyID && formID) {
		// LEER
		const answerDoc = await getAnswerDoc(companyID, formID)
		const answerData = (await answerDoc.get()).data() as FormAnswer

		// ACTUALIZAR ESTADO
		const states = answerData.states || []
		states[index] = newState

		// GUARDAR
		return answerDoc.set(answerData, { merge: true })
	}
}

// BORRAR RESPUESTA
export const deleteAnswer = async (index: number, formID?: string, companyID?: string) => {
	if (companyID && formID) {
		// LEER
		const answerDoc = await getAnswerDoc(companyID, formID)
		const companyAnswers = (await answerDoc.get()).data() as FormAnswer
		companyAnswers.data = companyAnswers.data.filter((_res: any, i: number) => index !== i)
		companyAnswers.dates = companyAnswers.dates.filter((_res: any, i: number) => index !== i)
		companyAnswers.states = companyAnswers.states.filter((_res: any, i: number) => index !== i)
		return answerDoc.set(companyAnswers)
	}
}

export const renameCompany = async () => {
	const collection = await getCollection('business')
	const doc = collection.doc('jsstoreguatemala').collection('answers').doc('IPHONE')
	const doc2 = collection.doc('jsstoreguatemala').collection('answers').doc('iPhone')
	const data = (await doc.get()).data()
	if (data) doc2.set(data)
}
