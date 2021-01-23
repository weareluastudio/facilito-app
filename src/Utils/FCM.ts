// INSTANCIA DE FIREBASE Y BASE DE DATOS LOCAL
import firebase from 'Keys/Firebase'

// FIREBASE AUTH, FIREBASE FIRESTORE, FIREBASE CLOUD MESSAGING, CLOUD FUNCTIONS
import 'firebase/messaging'
import 'firebase/firestore'

// =============== GLOBALS ===============
const db = firebase.firestore()
let fcmHandler: number = 0

// =========== NOTIFICACIONES ============
// INICIAR NOTIFICACIONES
export const initFCM = async () => {
	if (firebase.messaging.isSupported()) {
		const messaging = firebase.messaging()
		if (fcmHandler === 0)
			return await messaging.getToken({
				vapidKey:
					'BFCLVNkLDKeJcGQ36sECZ33fsc9FtPKfE2-KSyZFLjnnt6PyQ0om3Vh-M78QgjT0Fh5zQGU9FqYUPoUnBKbRtZk',
			})

		fcmHandler++
	}
}

// ENVIAR TOKEN A LA DB
export const sendToken = async (token: string, company?: string) => {
	if (company) {
		// DOC
		const col = await db.collection('business')
		const doc = col.doc(company)
		const business = ((await doc.get()).data() as Business) || undefined
		const tokens: string[] = business?.tokens || []

		// AGREGAR
		tokens.push(token)

		// GUARDAR
		return doc.set({ tokens }, { merge: true })
	}
}

// PEDIR PERMISO PARA NOTIFICAR
export const requestPush = async (company?: string) => {
	// OBTENER TOKEN
	const token: string | undefined = await initFCM()

	// GUARDAR
	if (token && company)
		Notification.requestPermission()
			.then(async () => {
				// ENVIAR TOKEN AL SERVIDOR
				if (!window.localStorage.getItem('token') && token.length > 0 && company)
					sendToken(token, company).then(() => window.localStorage.setItem('token', token || ''))
			})

			// NO EXISTE PERMISO DEL USUARIO
			.catch((err: Error) => {
				console.log('Unable to get permission to notify.', err)
			})
}
