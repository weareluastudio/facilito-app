// REACT
import React from 'react'

// ESTILOS
import Styles from './CreateForm.module.scss'

// ICONOS
import { Add } from '@material-ui/icons'

// COMPONENTE
const CreateForm = () => {

	return (
		<div className={Styles.container}>
            <div className={Styles.create}>
                <Add style={{width: '90px', height: '90px', color: '#1AA5BB'}}/>
            </div>
		</div>
	)
}

export default CreateForm
