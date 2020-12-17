// LEER REFERENCIA
export const getRealtimeRef = async (id: string) => {
	// FIREBASE
	const firebase = (await import('Keys/Firebase')).default
	await import('firebase/database')

	// REFERENCIA
	const realtime = firebase.database()
	return realtime.ref(id)
}
