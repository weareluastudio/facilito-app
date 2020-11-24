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

export const setUserRole = async (email: string, role: 'admin' | 'user') => {
	// ASIGNAR ROLE
	setUserFirestore(
		{
			email,
			role,
		},
		true
	)
}

export default newBusiness
