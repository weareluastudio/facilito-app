// REACT
import React from 'react'

// MATERIAL
import MenuItem from '@material-ui/core/MenuItem'
import Menu from '@material-ui/core/Menu'

// ICONOS
import { HighlightOff } from '@material-ui/icons'
import { deleteForm } from './../../Utils/Forms';

// PROPS
interface CloseMenuProps {
	anchorEl: HTMLElement | null
	onClose: () => any
    open: boolean
    urlCompany: string
    formID: string
}

const CloseMenu: React.FC<CloseMenuProps> = (props: CloseMenuProps) => {
	// CERRAR SESIÓN
	const logoutEv = () => {
		window.Alert({
			title: 'Eliminar formulario',
			body: 'El formulario se eliminara de forma permanente ¿Deseas eliminarlo?',
			type: 'confirm',
			onConfirm: () => {
                deleteForm(props.urlCompany, props.formID).then(()=>{
                    window.location.reload()
                })
			},
        })
        
	}

	return (
		<Menu
			keepMounted
			anchorEl={props.anchorEl}
			open={props.open}
			onClose={props.onClose}
			id='account-menu'>
			<MenuItem onClick={logoutEv}>
				<HighlightOff style={{ marginRight: '10px', color: 'red', fontWeight: "bold" }} />
				Eliminar
			</MenuItem>
		</Menu>
	)
}

export default CloseMenu
