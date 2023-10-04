import { getDoc } from 'firebase/firestore'
import { getCollection } from './db'

/**
 * Obtener documento
 * @param  {string} companyID
 * @param  {string} formID
 */
const getBillingDoc = async (companyID: string, formID: string) => {
	const { collection, doc } = await import('firebase/firestore')

	// LEER
	const businessCol = await getCollection('business')
	const businessDoc = doc(businessCol, companyID)
	const billingCol = collection(businessDoc, 'billing')
	const formDoc = doc(billingCol, formID)
	return formDoc
}

interface DigifactResp {
	suggestedFileName2: string
	responseData3: string
	authNumber: string
	code: number
}

export interface BillingForm extends DigifactResp {
	storageURL?: string
	answerId: number
	status: string
	updated: Date
}

export const getBillingData = async (companyID: string, formID: string) => {
	const formDoc = await getBillingDoc(companyID, formID)
	const formSnap = await getDoc(formDoc)
	return formSnap.data() as {
		data: Record<number, BillingForm>
	}
}
