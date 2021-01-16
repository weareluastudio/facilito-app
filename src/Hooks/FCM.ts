// REACT
import { useEffect } from 'react'

// NOTIFICACIONES PUSH
export const usePush = (company?: string) => {
	useEffect(() => {
		import('Utils/FCM').then(({ requestPush }) => {
			requestPush(company)
		})
	}, [company])
}
