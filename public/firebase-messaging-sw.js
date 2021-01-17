importScripts('https://www.gstatic.com/firebasejs/8.1.1/firebase-app.js')
importScripts('https://www.gstatic.com/firebasejs/8.1.1/firebase-messaging.js')

firebase.initializeApp({
	apiKey: 'AIzaSyAwWXWg7FaK8INgl47k9nkQE_mOvJLWdEc',
	authDomain: 'facilito-app.firebaseapp.com',
	databaseURL: 'https://facilito-app.firebaseio.com',
	projectId: 'facilito-app',
	storageBucket: 'facilito-app.appspot.com',
	messagingSenderId: '37962835039',
	appId: '1:37962835039:web:d297864eaf27e71fcf67ea',
	measurementId: 'G-KQKJ0S6GJB',
})

const messaging = firebase.messaging()
messaging.setBackgroundMessageHandler(function (payload) {
	console.log('[firebase-messaging-sw.js] Received background message ', payload)

	const title = payload.data.title
	const notificationTitle = `${title.charAt(0).toUpperCase()}${title.substr(1)}`
	const notificationOptions = {
		body: payload.data.message,
		icon: '/images/maskable_icon.png',
		badge: '/images/badge.png',
		data: {
			form: payload.data.formId,
			company: payload.data.companyID,
		},
		actions:
			payload.data.url === 'noAnswer'
				? undefined
				: [
						{
							action: 'seeAnswer',
							title: 'Ver respuesta',
							icon: '/images/eye.png',
						},
				  ],
		vibrate: [200, 200, 200],
	}

	return self.registration.showNotification(notificationTitle, notificationOptions)
})

self.addEventListener('notificationclick', (event) => {
	// CERRAR NOTIFICACIÓN
	event.notification.close()

	// ABRIR VENTANA
	const promise = new Promise(function (resolve) {
		setTimeout(resolve, 3000)
	}).then(() => {
		// RESPUESTAS
		if (event.notification.data.url !== 'noAnswer')
			clients.openWindow(`/f/${event.notification.data.form}/respuestas`)
		// FORMULARIOS
		else clients.openWindow('/formularios')
	})

	// ESPERAR A ABRIR VENTANA
	event.waitUntil(promise)
})
