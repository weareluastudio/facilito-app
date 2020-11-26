// REACT
import React from 'react'

// ESTILOS
import Styles from './NewForm.module.scss'

// COMPONENTES
import FormTopbar from 'Components/FormTopbar/FormTopbar'

const NewFormView = () => {
	return (
		<div className={Styles.container}>
			<FormTopbar />
		</div>
	)
}

export default NewFormView
