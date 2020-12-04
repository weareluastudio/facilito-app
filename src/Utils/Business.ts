// DB
import { setUserFirestore } from './Auth'
import { getCollection } from './DB'

// GUARDAR NUEVA EMPRESA
const newBusiness = async (data: Business, userEmail: string) => {
	// COLECCIÓN DE EMPRESA
	const businessCol = await getCollection('business')
	const businessDoc = businessCol.doc(data.url)

	// VALIDAR NOMBRE
	const businessData = await businessDoc.get()
	if (!businessData.exists) return businessDoc.set({ ...data, users: [userEmail] })
	else
		throw new Error(
			'El nombre de usuario no esta disponible, recuerda que este sera el único identificador de tus formularios, intenta nuevamente.'
		)
}

// OBTENER TODAS LAS EMPRESAS
export const getBusiness = async () => {
	// COLECCIÓN DE EMPRESA
	const businessCol = await getCollection('business')
	const businessReq = await businessCol.get()
	const businessDocs = businessReq.docs.map((doc) => doc.data()) as Business[]
	return businessDocs
}

// OBTENER EMPRESA
export const getCompany = async (url: string) => {
	if (url) {
		// COLECCIÓN DE EMPRESA
		const businessCol = await getCollection('business')
		const businessDoc = businessCol.doc(url)
		const businessData = (await businessDoc.get()).data() as Business
		return businessData
	} else return null
}

export const setUserRole = async (business: string, email: string, role: 'admin' | 'user') => {
	// ASIGNAR ROLE
	setUserFirestore(
		{
			business,
			email,
			role,
		},
		true
	)
}

// nombre
// telefono
// mail
// direccion
// observaciones

// en tarjeta de producto agregar opciones variables

export default newBusiness

// ACTUALIZAR EMPRESA
export const updateBusiness = async (data: Business, url: string) => {
	// COLECCIÓN DE EMPRESA
	const businessCol = await getCollection('business')
	const businessDoc = businessCol.doc(url)

	// VALIDAR NOMBRE | Data vieja
	const businessData = await businessDoc.get()
	const business = businessData.data() as Business

	const newBusiness = businessCol.doc(data.url)
	const newBusinessData = await newBusiness.get()

	if (!newBusinessData.exists || url === data.url) {
		await businessDoc.delete()
		return businessDoc.set({ ...business, ...data })
	} else {
		throw new Error(
			'El nombre de usuario no esta disponible, recuerda que este sera el único identificador de tus formularios, intenta nuevamente.'
		)
	}
}

// AGREGAR LA URL A LA LISTA DE FORMULARIOS
export const addBusinessFormURL = async (url: string, companyURL: string) => {
	// COLECCIÓN DE EMPRESA
	const businessCol = await getCollection('business')
	const businessDoc = businessCol.doc(companyURL)

	const businessData = (await businessDoc.get()).data() as Business
	const forms = businessData.forms || []
	forms.push(url)
	businessData.forms = forms
	return businessDoc.set(businessData)
}
