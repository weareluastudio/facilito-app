// REACT
import React from 'react'

// MATERIAL
import MenuItem from '@material-ui/core/MenuItem'
import Menu from '@material-ui/core/Menu'

// ICONOS
import { AddCircle } from '@material-ui/icons'


// PROPS
interface AddTemplateProps {
	anchorEl: HTMLElement | null
	onClose: () => any
	open: boolean
	templateID: string
	urlCompany?: string
}

const AddTemplate: React.FC<AddTemplateProps> = (props: AddTemplateProps) => {
	// CERRAR SESIÓN
	const logoutEv = () => {
		window.Alert({
			title: 'Deseas agregar esta plantilla a tu formulario?',
			body: 'Podras cambiar de plantilla despues ¿Deseas continuar?',
			type: 'confirm',
			onConfirm: async () => {
				console.log('Plantilla agregada xd')
			},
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
                <AddCircle style={{ marginRight: '10px', color: '#3C54E6', fontWeight: 'bold' }} />
				Agregar
			</MenuItem>
		</Menu>
	)
}

export default AddTemplate
