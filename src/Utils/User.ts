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
