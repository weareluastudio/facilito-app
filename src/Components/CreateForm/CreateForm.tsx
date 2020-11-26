// REACT
import React from 'react'

// ESTILOS
import Styles from './CreateForm.module.scss'

// LENGUAJE
import { useStrings } from 'Hooks/Context'

// ICONOS
import { Add } from '@material-ui/icons'

// COMPONENTE
const CreateForm = () => {
	// LENGUAJE
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			<h1>{lang.forms["create-form"]}</h1>
            <div className={Styles.create}>
                <Add style={{width: '90px', height: '90px', color: '#1AA5BB'}}/>
            </div>
		</div>
	)
}

export default CreateForm
