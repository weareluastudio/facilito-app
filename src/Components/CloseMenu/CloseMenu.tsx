// REACT
import React from 'react'

// MATERIAL
import MenuItem from '@material-ui/core/MenuItem'
import Menu from '@material-ui/core/Menu'

// ICONOS
import HighlightOff from '@material-ui/icons/HighlightOff'

// UTILS
import { deleteForm, deleteFormFromStorage } from 'Utils/Forms'
import { removeBusinessForm } from 'Utils/Business'
import { deleteAnswersForm } from 'Utils/Answers'
import { deleteEventForm } from 'Utils/Events'
import { deleteURL } from 'Utils/Urls'
import { useUser } from 'Hooks/Context'

// PROPS
interface CloseMenuProps {
	anchorEl: HTMLElement | null
	onDelete: EmptyFunction
	onClose: EmptyFunction
	open: boolean
	urlCompany: string
	formID: string
	formURL: string
}

const CloseMenu: React.FC<CloseMenuProps> = (props: CloseMenuProps) => {
	// USUARIO
	const user = useUser()

	// CERRAR SESIÓN
	const logoutEv = () => {
		props.onClose()
		if (user?.role === 'admin') {
			window.Alert({
				title: 'Eliminar formulario',
				body: 'El formulario se eliminara de forma permanente ¿Deseas eliminarlo?',
				type: 'confirm',
				onConfirm: async () => {
					props.onDelete()
					await deleteForm(props.urlCompany, props.formID)
					await removeBusinessForm(props.formID, props.urlCompany)
					await deleteFormFromStorage(props.urlCompany, props.formID)
					await deleteAnswersForm(props.urlCompany, props.formID)
					await deleteEventForm(props.urlCompany, props.formID)
					await deleteURL(props.formURL)
				},
			})
		} else
			window.Alert({
				title: 'Ocurrió un error',
				body:
					'Solo los administradores de este comercio pueden realizar esta acción, solicita permisos de administrador.',
				type: 'error',
			})
	}

	return (
		<Menu
			keepMounted
			anchorEl={props.anchorEl}
			open={props.open}
			onClose={props.onClose}
			id='close-menu'>
			<MenuItem onClick={logoutEv}>
				<HighlightOff style={{ marginRight: '10px', color: 'red', fontWeight: 'bold' }} />
				Eliminar
			</MenuItem>
		</Menu>
	)
}

export default CloseMenu
