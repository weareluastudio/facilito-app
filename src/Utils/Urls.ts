import { getCollection } from './DB'

// LEER FORMULARIO
const getUrlDoc = async (companyID: string, formID: string) => {
	// LEER
	const formsCol = await getCollection('urls')
	const companyDoc = formsCol.doc(`${companyID}_${formID}`)
	return companyDoc
}

// CAMBIOS EN BITLY
export const bitlyListener = async (
	setURlData: (urlData: FormUrl | undefined) => any,
	companyID?: string,
	formId?: string
) => {
	if (companyID && formId) {
		// DOC
		const urlDoc = await getUrlDoc(companyID, formId)

		// LISTENER
		return urlDoc.onSnapshot((snap) => {
			// LEER DATOS
			const urlData: FormUrl = snap.data() as FormUrl
			setURlData(urlData)
		})
	}
}
