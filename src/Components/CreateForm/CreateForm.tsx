// REACT
import React, { ChangeEvent } from 'react'

// ESTILOS
import Styles from './CreateForm.module.scss'

// ICONOS
import { Add } from '@material-ui/icons'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// MATERIAL
import { TextField } from '@material-ui/core'

// UTILS & HOOKS
import { addBusinessFormURL } from 'Utils/Business'
import { useCompany } from 'Hooks/Context'
import { stringToUrl } from 'Utils/Tools'

// COMPONENTE
const CreateForm = () => {
	// HISTORY
	const history = useHistory()

	// COMPANY
	const company = useCompany()

	// ENVIAR A LA CREACIÓN DEL FORMULARIO
	const sendCreate = () => {
		let name: string = ''

		// MOSTRAR
		window.Alert({
			title: 'Crear formulario',
			body: 'Para crear un nuevo formulario debes escribir el nombre de formulario',
			type: 'confirm',
			onConfirm: () => {
				if (company && name && company.id) {
					// GUARDAR NOMBRE
					const parsedName: string = stringToUrl(name)

					addBusinessFormURL(parsedName, company.id).then(() => {
						window.hideAlert()
						history.push(`${ROUTES.newForm}?title=${name}`.replace(':formID', parsedName))
					})
				}
			},
			customElements: (
				<TextField
					label='Nombre del formulario'
					helperText='No incluyas símbolos ni espacios en blanco'
					fullWidth={true}
					onChange={(e: ChangeEvent<HTMLInputElement>) => (name = e.target.value)}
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
