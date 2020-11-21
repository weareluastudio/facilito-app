// GLOBALES
let globalAuth: (() => firebase.default.auth.Auth) | null = null
let fbProvider: firebase.default.auth.FacebookAuthProvider | null = null
let gProvider: firebase.default.auth.GoogleAuthProvider | null = null

// INSTANCIA DE AUTH
export const getAuth = async () => {
	const firebase = await import('Keys/Firebase')
	await import('firebase/auth')

	// INSTANCIA
	if (globalAuth === null) {
		globalAuth = firebase.default.auth
		globalAuth().languageCode = 'es-GT'

		// PROVIDERS
		fbProvider = new firebase.default.auth.FacebookAuthProvider()
		gProvider = new firebase.default.auth.GoogleAuthProvider()
	}

	// LISTENER
	return globalAuth
}

// INICIAR CON FACEBOOK
export const facebookSigning = async () => {
	// AUTH
	const auth = await getAuth()

	// INICIAR
	if (fbProvider)
		auth()
			.signInWithPopup(fbProvider)
			// @ts-ignore
			.then((res) => window.localStorage.setItem('fbToken', res.credential.accessToken))
}

// INICIAR CON GOOGLE
export const googleSigning = async () => {
	// AUTH
	const auth = await getAuth()

	// INICIAR
	if (gProvider)
		auth()
			.signInWithPopup(gProvider)
			// @ts-ignore
			.then((res) => window.localStorage.setItem('gToken', res.credential.accessToken))
}
