// REACT
import { useEffect } from 'react'

// TOOLS
import { badgeList, evaluatePath } from './Tools'

// OCULTAR O MOSTRAR
export const useToggleBar = (
	setShowTopbar: React.Dispatch<React.SetStateAction<[boolean, boolean]>>,
	history: any
) => {
	useEffect(() => {
		// LISTENER
		let listener = history.listen((location: Location) => {
			const path: string = location.pathname
			setShowTopbar(evaluatePath(path))
		})

		// LIMPIAR
		return () => {
			listener()
		}
	}, [setShowTopbar, history])
}

// HOOK DE BADGE
export const useBadgeIndex = (
	badge: string,
	setBadgeIndex: React.Dispatch<React.SetStateAction<number>>
) => {
	useEffect(() => {
		setBadgeIndex(badgeList.indexOf(badge))
	}, [badge, setBadgeIndex])
}
