// DB
import { setUserFirestore } from './Auth'
import { getCollection } from './DB'
import { getCallable } from './Functions'
import { getRealtimeRef } from './Realtime'

// DOCUMENTO DE EMPRES
const getBusinessDoc = async (url: string) => {
	// COLECCIÓN DE EMPRESA
	const businessCol = await getCollection('business')
	const businessDoc = businessCol.doc(url)
	return businessDoc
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
		const businessDoc = await getBusinessDoc(url)
		const businessData = (await businessDoc.get()).data() as Business
		return businessData
	} else return null
}

// AGREGAR USUARIO
export const addUserToCompany = async (companyURL: string, userEmail: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)
	const businessData = (await businessDoc.get()).data() as Business
	const users = businessData.users || []

	// AGREGAR
	users.push(userEmail)
	businessData.users = users

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// CAMBIAR ROLE DE USUARIO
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

// ACTUALIZAR EMPRESA
export const updateBusiness = async (data: Business, url: string) => {
	// COLECCIÓN DE EMPRESA
	const businessCol = await getCollection('business')
	const businessDoc = businessCol.doc(url)

	const newBusiness = businessCol.doc(data.url)
	const newBusinessData = await newBusiness.get()

	if (!newBusinessData.exists || url === data.url) {
		await businessDoc.delete()
		return businessDoc.set({ ...data })
	} else {
		throw new Error(
			'El nombre de usuario no esta disponible, recuerda que este sera el único identificador de tus formularios, intenta nuevamente.'
		)
	}
}

// AGREGAR LA URL A LA LISTA DE FORMULARIOS
export const addBusinessFormURL = async (id: string, companyURL: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)
	const businessData = (await businessDoc.get()).data() as Business
	const forms = businessData.forms || []

	// AGREGAR
	forms.push(id)
	businessData.forms = forms

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// AGREGAR LA URL A LA LISTA DE CATEGORÍAS
export const addBusinessCategory = async (url: string, companyURL: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)
	const businessData = (await businessDoc.get()).data() as Business
	const categories = businessData.categories || []

	// AGREGAR
	categories.push(url)
	businessData.categories = categories

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// BORRAR UNA CATEGORÍA
export const deleteBusinessCategory = async (companyURL: string, category: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)

	// LISTA
	const businessData = (await businessDoc.get()).data() as Business
	const categories = businessData.categories || []

	// REMOVER
	const categoriesFiltered = categories.filter((categoriId: string) => categoriId !== category)
	businessData.categories = categoriesFiltered

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// AGREGAR LA URL A LA LISTA DE CATEGORÍAS
export const addBusinessProducts = async (url: string, companyURL: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)
	const businessData = (await businessDoc.get()).data() as Business
	const products = businessData.products || []

	// AGREGAR
	products.push(url)
	businessData.products = products

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// REMOVER LA URL A LA LISTA DE PRODUCTOS
export const removeProductBusiness = async (id: string, companyURL: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)

	// LISTA
	const businessData = (await businessDoc.get()).data() as Business
	const products = businessData.products || []

	// REMOVER
	const productsFiltered = products.filter((productID: string) => productID !== id)
	businessData.products = productsFiltered

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// REMOVER LA URL A LA LISTA DE FORMULARIOS
export const removeBusinessForm = async (id: string, companyURL: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)

	// LISTA
	const businessData = (await businessDoc.get()).data() as Business
	const forms = businessData.forms || []

	// REMOVER
	const formsFiltered = forms.filter((formId: string) => formId !== id)
	businessData.forms = formsFiltered

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// ENVIAR SOLICITUD DE ADMISIÓN
export const sendAdmissionRequest = async (userName: string, business: Business) => {
	const userAdmission = await getCallable('userAdmission')
	return userAdmission({
		userName,
		business,
	})
}

// ENVIAR SOLICITUD DE ADMISIÓN (EMPRESA)
export const sendAdmissionRequestCompany = async (userName: string, business: Business) => {
	const companyAdmission = await getCallable('companyAdmission')
	return companyAdmission({
		userName,
		business,
	})
}

// BUSCAR ADMISIÓN
export const getAdmission = async (id: string, setAdmission: (admission?: Admission) => any) => {
	// LEER
	const admissionRef = await getRealtimeRef('admissions')
	const admissionDoc = admissionRef.child(id)

	// ENVIAR
	admissionDoc.once('value', (snap) => {
		setAdmission(snap.val())
	})
}

// BORRAR ADMISSION
export const deleteAdmission = async (id: string) => {
	// LEER
	const admissionRef = await getRealtimeRef('admissions')
	const admissionDoc = admissionRef.child(id)

	// ENVIAR
	return admissionDoc.remove()
}

// REMPLAZAR LA URL A LA LISTA DE FORMULARIOS
export const replaceBusinessFormURL = async (oldID: string, newId: string, companyURL: string) => {
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)

	// LISTA
	const businessData = (await businessDoc.get()).data() as Business
	const forms = businessData.forms || []

	// REMOVER
	const formsReplaced: string[] = forms.map((formId: string) => {
		if (formId === oldID) return newId
		else return formId
	})
	businessData.forms = formsReplaced

	// ACTUALIZAR
	return businessDoc.set(businessData)
}

// EDITAR CATEGORIAS 
export const updateBusinessCategories = async (name: string, newName: string, companyURL: string)=>{
	// COLECCIÓN DE EMPRESA
	const businessDoc = await getBusinessDoc(companyURL)

	// LISTA
	const businessData = (await businessDoc.get()).data() as Business
	const categories = businessData.categories || []

	// REMOVER
	const categoriesReplaced: string[] = categories.map((catId: string) => {
		if (catId === name) return newName
		else return catId
	})
	businessData.categories = categoriesReplaced

	// ACTUALIZAR
	return businessDoc.set(businessData)
}