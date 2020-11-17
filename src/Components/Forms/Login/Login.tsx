// REACT
import React, { useContext } from 'react'

// ESTILOS
import Styles from './Login.module.scss'

// COMPONENTES
import Input from 'Components/Inputs/Text'

// CONTEXTOS
import MainContext from 'Context/MainContext'

const LoginForm = () => {
	// LENGUAJE
	const { lang } = useContext(MainContext)

	return (
		<div className={Styles.container}>
			{lang.login.formInputs.map((inputFields: FormInput, key: number) => (
				<Input
					key={key}
					type={inputFields.type}
					placeholder={inputFields.name}
					id={inputFields.field}
				/>
			))}
		</div>
	)
}

export default LoginForm
