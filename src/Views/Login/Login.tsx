// REACT
// REACT
import React from 'react'

// COMPONENTES
import LoginForm from 'Components/Forms/Login/Login'

// ESTILOS
import Styles from './Login.module.scss'

// COMPONENTE
const Login = () => {
	return (
		<div className={Styles.container}>
			<LoginForm />
		</div>
	)
}

export default Login
