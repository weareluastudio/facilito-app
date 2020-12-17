import { getCollection } from 'Utils/DB'

// USER
export const getUser = async (email: string) => {
	if (email) {
		// DOC
		const userCol = await getCollection('users')
		const userDoc = userCol.doc(email)

		// USUARIO
		const user = (await userDoc.get()).data() as User
		return user
	} else return null
}

// ACTUALIZAR USUARIO
export const addCompanyToUser = async (
	role: 'admin' | 'user',
	email?: string,
	companyURL?: string
) => {
	if (companyURL && email) {
		// DOC
		const userCol = await getCollection('users')
		const userDoc = userCol.doc(email)

		// USUARIO
		return userDoc.set(
			{
				business: companyURL,
				role,
			},
			{ merge: true }
		)
	} else return null
}
