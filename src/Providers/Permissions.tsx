// REACT
import React, { useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import { useCompany } from 'Hooks/Context'

const PermissionsProvider: React.FC = (props) => {
	// HISTORY
	const history = useHistory()

	// COMPANY
	const company = useCompany()
	const permissions = company?.permissions

	useEffect(() => {
		let listener: any = null
		if (permissions) {
			// LISTENER
			listener = history.listen((location: any) => {
				const path: string = location.pathname.substr(1)
				console.log(path)
				if (
					((path.match(/f\/.+$/) || path.match(/f\/.+\/respuestas$/)) && !permissions.forms) ||
					(path === 'calendario' && !permissions.calendar) ||
					((path === 'productos' || path.startsWith('p/')) && !permissions.products) ||
					((path === 'livetracking' || path.match(/l\/.+\/setting$/)) && !permissions.tracking)
				) {
					history.goBack()
					window.Alert({
						title: 'Ocurrió un error',
						body:
							'Actualmente no tienes los permisos necesarios para acceder a esta funcionalidad.',
						type: 'error',
					})
				}
			})
		}

		// LIMPIAR
		return () => {
			if (listener) listener()
		}
	}, [permissions, history])

	return <>{props.children}</>
}

export default PermissionsProvider
