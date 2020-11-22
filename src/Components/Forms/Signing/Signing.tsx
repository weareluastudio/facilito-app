// REACT
import React, { FormEvent, MutableRefObject, RefObject, MouseEvent, useRef } from 'react'

// ESTILOS
import Styles from './Signing.module.scss'

// COMPONENTES
import SocialLogin from 'Components/Forms/SocialLogin/SocialLogin'
import { startSigning } from '../Login/LoginVerification'
import Input from 'Components/Inputs/Text'

// HOOKS
import { useStrings } from 'Hooks/Context'

// ICONOS
import AlternateEmail from '@material-ui/icons/AlternateEmail'
import Person from '@material-ui/icons/Person'
import Lock from '@material-ui/icons/Lock'

// ASSETS
import Logo from 'Assets/brand/logo.png'

// MATERIAL
import LinearProgress from '@material-ui/core/LinearProgress'
import CTAButton from 'Components/Button/Cta'
import Button from '@material-ui/core/Button'

// ICONOS
const inputIcons: JSX.Element[] = [<AlternateEmail />, <Lock />]

// INICIALES
const defLoginData: SigningData = {
	semail: '',
	spass: '',
	name: '',
}

// PROPIEDADES
interface FormProps {
	onLogin: () => any
}

const SigningForm: React.FC<FormProps> = (props: FormProps) => {
	// LENGUAJE
	const lang = useStrings()

	// REFERENCIAS
	const loginDataRef: MutableRefObject<SigningData> = useRef({ ...defLoginData })
	const progressRef: RefObject<HTMLDivElement> = useRef(null)

	// ENVIAR FORMULARIO
	const handleSubmit = (event: MouseEvent | FormEvent, _unlock?: () => any) => {
		// EVITAR RELOAD
		event.preventDefault()

		// CREAR USUARIO
		startSigning(event, loginDataRef, progressRef, true)
	}

	// GUARDAR DATOS
	const saveFormData = (inputData: InputData) =>
		(loginDataRef.current[inputData.name] = inputData.value.toString())

	return (
		<div className={Styles.container}>
			{/* BLOQUEAR PANTALLA CON PROGRESSBAR */}
			<div className={Styles.lockScreen} ref={progressRef}>
				<LinearProgress className={Styles.progress} />
			</div>

			<div className={Styles.content}>
				{/* TITULO */}
				<div className={Styles.title}>
					<img src={Logo} alt='Logo' />
					<h1>{lang.signing.create}</h1>
				</div>

				{/* FORMULARIO */}
				<form className={Styles.form} onSubmit={handleSubmit}>
					<Input
						type='text'
						placeholder={lang.signing.nameInput}
						id='name'
						onWrite={saveFormData}
						icon={<Person />}
						autoComplete='username'
					/>

					{lang.login.formInputs.map((inputFields: FormInput, key: number) => (
						<Input
							key={key}
							type={inputFields.type}
							placeholder={inputFields.label}
							id={'s' + inputFields.field}
							onWrite={saveFormData}
							icon={inputIcons[key]}
							autoComplete={inputFields.autocomplete}
						/>
					))}
					<CTAButton text={lang.login.signing} onClick={handleSubmit} />
				</form>

				{/* SOCIAL */}
				<SocialLogin />

				{/* ACCIONES */}
				<div className={Styles.actions}>
					<Button onClick={props.onLogin}>{lang.login.cta}</Button>
				</div>
			</div>
		</div>
	)
}

export default SigningForm
