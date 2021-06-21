// REACT
import React, { useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import { useCompany } from 'Hooks/Context'

const PermissionsProvider: React.FC = (props) => {
	// HISTORY
	const history = useHistory()
	const path = history.location.pathname

	// COMPANY
	const company = useCompany()
	const permissions = company?.permissions

	useEffect(() => {
		if (permissions) {
			if (
				((path.match(/f\/.+$/) || path.match(/f\/.+\/respuestas$/)) && !permissions.forms) ||
				(path === 'calendario' && !permissions.calendar) ||
				((path === 'products' || path.startsWith('p/')) && !permissions.products) ||
				((path === 'livetracking' || path.match(/l\/.+\/setting$/)) && !permissions.tracking)
			) {
				history.goBack()
				window.Alert({
					title: 'Ocurrió un error',
					body: 'Actualmente no tienes los permisos necesarios para acceder a esta funcionalidad',
					type: 'error',
				})
			}
		}
	}, [permissions, history, path])

	return <>{props.children}</>
}

export default PermissionsProvider
