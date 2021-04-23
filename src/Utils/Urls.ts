import { getCollection } from './DB'

// GUARDAR URL
export const saveUrl = async (alreadyFclt: boolean, fcltCode: string, fcltRequest: FcltRequest) => {
	// AGREGAR
	if (!alreadyFclt) {
		// COLECCION
		const col = await getCollection('urls')
		const doc = col.doc(fcltCode)

		// AGREGAR
		return doc.set(fcltRequest)
	}
}

// VALIDAR URLS
export const validateURL = async (url: string) => {
	const col = await getCollection('urls')
	const doc = col.doc(url)
	const exists = (await doc.get()).exists

	return !exists || false
}

// BORRAR URL
export const deleteURL = async (url: string) => {
	const col = await getCollection('urls')
	const doc = col.doc(url)
	return doc.delete()
}
