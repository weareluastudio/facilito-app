// REACT
import { useEffect } from 'react'

// TOOLS
import { evaluatePath } from '../Helpers/Path'

// OCULTAR O MOSTRAR
export const useToggleFooter = (
	setShowFooter: React.Dispatch<React.SetStateAction<boolean>>,
	initialPath: string,
	history: any
) => {
	useEffect(() => {
		// LISTENER
		let listener = history.listen((location: Location) => {
			const path: string = location.pathname
			setShowFooter(evaluatePath(path))
		})

		setShowFooter(evaluatePath(initialPath))

		// LIMPIAR
		return () => {
			listener()
		}
	}, [setShowFooter, history, initialPath])
}
