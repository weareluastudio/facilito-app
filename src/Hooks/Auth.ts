// TOOLS
import { getAuth } from 'Utils/Auth'

// AUTH
export const useAuth = async (cb: (user: firebase.default.User | null) => any) => {
	const auth = await getAuth()
	auth().onAuthStateChanged((user: firebase.default.User | null) => cb(user))
}
