import firebase from 'firebase/app'
import 'firebase/analytics'

if (firebase.apps.length === 0) {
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
	firebase.analytics()
}

export default firebase
