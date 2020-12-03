// REACT
import React from 'react'

// ESTILOS
import Styles from './CreateForm.module.scss'

// ICONOS
import { Add } from '@material-ui/icons'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'
import { TextField } from '@material-ui/core'
import { addBusinessFormURL } from 'Utils/Business'
import { useCompany } from 'Hooks/Context'

// COMPONENTE
const CreateForm = () => {
	// HISTORY
	const history = useHistory()

	// COMPANY
	const company = useCompany()

	// ENVIAR A LA CREACION DEL FORMULARIO
	const sendCreate = () => {
		let url: string = ''

		window.Alert({
			title: 'Crear formulario',
			body: 'Para crear un nuevo formulario debes escribir la URL pública.',
			type: 'confirm',
			onConfirm: () => {
				if (company && url && company.url) {
					addBusinessFormURL(url, company.url).then(() => {
						history.push(ROUTES.newForm.replace(':formID', url))
					})
				}
			},
			customElements: (
				<TextField
					label='URL del formulario'
					helperText='No incluyas simbolos ni espacios en blanco'
					fullWidth={true}
					onChange={(e: any) => (url = e.target.value)}
				/>
			),
		})
	}

	return (
		<div className={Styles.container} onClick={sendCreate}>
			<div className={Styles.create}>
				<Add style={{ width: '90px', height: '90px', color: '#1AA5BB' }} />
			</div>
		</div>
	)
}

export default CreateForm
