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

// COMPONENTE
const CreateForm = () => {

	// HISTORY
	const history = useHistory()

	// ENVIAR A LA CREACION DEL FORMULARIO
	const sendCreate = ()=>{
		history.push(ROUTES.newForm)
	}

	return (
		<div className={Styles.container} onClick={sendCreate}>
            <div className={Styles.create}>
                <Add style={{width: '90px', height: '90px', color: '#1AA5BB'}}/>
            </div>
		</div>
	)
}

export default CreateForm
