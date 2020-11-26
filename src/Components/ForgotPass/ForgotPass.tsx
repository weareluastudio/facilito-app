// REACT
import React from 'react'

// ESTILOS
import Styles from './ForgotPass.module.scss'

// COMPONENTES
import Input from 'Components/Inputs/Text'

// ICONOS
import Mail from '@material-ui/icons/Mail'

// UTILS
import { forgotPass } from 'Utils/Auth'

// RESTABLECER PASSWORD
const resetPass = () => {
	// EMAIL
	let tempEmail: string = ''
	const getEmail = (data: InputData) => (tempEmail = data.value.toString())

	// ALERTA
	window.Alert({
		title: 'Recuperar',
		body: 'Ingresa el correo electrónico al que deseas que enviemos un link de recuperación.',
		type: 'confirm',
		customElements: (
			<Input
				className={Styles.forgotEmail}
				onWrite={getEmail}
				placeholder='Correo electrónico'
				id='lEmail'
				type='email'
				icon={<Mail />}
			/>
		),
		onConfirm: () =>
			forgotPass(
				tempEmail,
				() => {
					window.Alert({
						title: '',
						body:
							'Revisa tu correo electrónico para poder restablecer tu contraseña. (Recuerda revisar el SPAM).',
						type: 'alert',
					})
				},
				(err: string) =>
					window.Alert({
						title: 'Ocurrió un error',
						body: err,
						type: 'error',
					})
			),
	})
}

export default resetPass
