// GLOBALES
let globalAuth: firebase.default.auth.Auth | null = null

// INSTANCIA DE AUTH
export const getAuth = async () => {
	const firebase = await import('Keys/Firebase')
	await import('firebase/auth')

	// INSTANCIA
	if (globalAuth === null) {
		globalAuth = firebase.default.auth()
		globalAuth.useDeviceLanguage()
	}

	// LISTENER
	return globalAuth
}
