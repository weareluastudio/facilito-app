// REACT
import React from 'react'

// ESTILOS
import Styles from './Login.module.scss'

// COMPONENTES
import Input from 'Components/Inputs/Text'

// HOOKS
import { useStrings } from 'Hooks/Context'

const LoginForm = () => {
	// LENGUAJE
	const lang = useStrings()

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
