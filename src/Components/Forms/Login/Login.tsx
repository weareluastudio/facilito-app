// REACT
import React, {
	ChangeEvent,
	FormEvent,
	MouseEvent,
	MutableRefObject,
	useState,
	useRef,
	RefObject,
} from 'react'

// ESTILOS
import Styles from './Login.module.scss'

// COMPONENTES
import SocialLogin from 'Components/Forms/SocialLogin/SocialLogin'
import resetPass from 'Components/ForgotPass/ForgotPass'
import { startSigning } from './LoginVerification'
import Input from 'Components/Inputs/Text'

// HOOKS
import { useStrings } from 'Hooks/Context'

// ICONOS
import AlternateEmail from '@material-ui/icons/AlternateEmail'
import Lock from '@material-ui/icons/Lock'

// ASSETS
import Logo from 'Assets/brand/logo.png'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import LinearProgress from '@material-ui/core/LinearProgress'
import Checkbox from '@material-ui/core/Checkbox'
import CTAButton from 'Components/Button/Cta'
import Button from '@material-ui/core/Button'

// ICONOS
const inputIcons: JSX.Element[] = [<AlternateEmail />, <Lock />]

// INICIALES
const defLoginData: LoginData = {
	email: '',
	pass: '',
}

// PROPIEDADES
interface FormProps {
	onSigning: () => any
}

const LoginForm: React.FC<FormProps> = (props: FormProps) => {
	// LENGUAJE
	const lang = useStrings()

	// ESTADO
	const [remember, setRemember] = useState<boolean>(true)

	// REFERENCIAS
	const loginDataRef: MutableRefObject<LoginData> = useRef({ ...defLoginData })
	const progressRef: RefObject<HTMLDivElement> = useRef(null)

	// ASIGNAR RECORDAR
	const handleRememberChange = (event: ChangeEvent) => {
		const inp = event.target as HTMLInputElement
		setRemember(inp.checked)
	}

	// ENVIAR FORMULARIO
	const handleSubmit = (event: FormEvent | MouseEvent) => {
		// EVITAR RELOAD
		event.preventDefault()

		// INICIAR SESIÓN
		startSigning(event, loginDataRef, progressRef)
	}

	// GUARDAR DATOS
	const saveFormData = (inputData: InputData) =>
		(loginDataRef.current[inputData.name] = inputData.value.toString())

	return (
		<div className={Styles.container}>
			{/* BLOQUEAR PANTALLA CON PROGRESS BAR */}
			<div className={Styles.lockScreen} ref={progressRef}>
				<LinearProgress className={Styles.progress} />
			</div>

			<div className={Styles.content}>
				{/* TITULO */}
				<div className={Styles.title}>
					<img src={Logo} alt='Logo' />
					<h1>{lang.login.welcome}</h1>
				</div>

				{/* FORMULARIO */}
				<form className={Styles.form} onSubmit={handleSubmit}>
					{lang.login.formInputs.map((inputFields: FormInput, key: number) => (
						<Input
							key={key}
							type={inputFields.type}
							placeholder={inputFields.label}
							id={inputFields.field}
							onWrite={saveFormData}
							icon={inputIcons[key]}
							autoComplete={inputFields.autocomplete}
						/>
					))}
					<FormControlLabel
						control={
							<Checkbox
								color='primary'
								checked={remember}
								onChange={handleRememberChange}
								name='remember'
							/>
						}
						label={lang.login.remember}
					/>
					<CTAButton text={lang.login.cta} onClick={handleSubmit} prevent />
				</form>

				{/* SOCIAL */}
				<SocialLogin />

				{/* ACCIONES */}
				<div className={Styles.actions}>
					<Button onClick={resetPass}>{lang.login.forgot}</Button>
					<Button onClick={props.onSigning}>{lang.login.signing}</Button>
				</div>
			</div>
		</div>
	)
}

export default LoginForm
