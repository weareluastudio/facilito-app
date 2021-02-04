// REACT
import React, { useRef, MutableRefObject, ChangeEvent, useState } from 'react'

// ESTILOS
import Styles from './FormSendMethods.module.scss'

// MATERIAL
import TextField from '@material-ui/core/TextField'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import InputAdornment from '@material-ui/core/InputAdornment'
import Button from '@material-ui/core/Button'

// ICONOS
import WhatsApp from '@material-ui/icons/WhatsApp'
import Email from '@material-ui/icons/Email'

// UTILS
import { verifyEmail } from 'Utils/Auth'
import { saveFormSendMethods } from 'Utils/Forms'

// PROPIEDADES
interface FormSendMethodsProps {
	upDateMethods: (methods: ConnectionMethods) => unknown
	cb: (answersConnection?: ConnectionMethods) => unknown
	companyID: string
	id: string
}

const defConnection: ConnectionMethods = {
	methods: [],
	whatsapp: 0,
	email: '',
}

const FormSendMethods = (props: FormSendMethodsProps) => {
	// STRINGS
	const lang = useStrings()

	// ERROR STATE
	const [err, setErr] = useState<[boolean, boolean]>([false, false])

	// DATOS
	const methodsRef: MutableRefObject<ConnectionMethods> = useRef({ ...defConnection })

	// GUARDAR EN REFERENCIA
	const saveOnMethods = (key: keyof ConnectionMethods) => (ev: ChangeEvent<HTMLInputElement>) =>
		(methodsRef.current[key] = key === 'whatsapp' ? parseInt(ev.target.value) : ev.target.value)

	// ENVIAR Y VALIDAR
	const validateFields = () => {
		const errVals: [boolean, boolean] = [false, false]
		let sendMethods: ('whatsapp' | 'email')[] = []

		// VALIDAR
		if (methodsRef.current.whatsapp.toString().length) {
			if (methodsRef.current.whatsapp.toString().length < 8) errVals[0] = true
			else sendMethods.push('whatsapp')
		}

		// VERIFICAR CORREOS
		if (methodsRef.current.email)
			if (!verifyEmail(methodsRef.current.email)) errVals[1] = true
			else sendMethods.push('email')

		// ACTUALIZAR ESTADO
		if (!errVals[0] && !errVals[1]) {
			// ASIGNAR MÉTODOS
			if (sendMethods.length) {
				methodsRef.current.methods = sendMethods
				saveFormSendMethods(props.companyID, props.id, methodsRef.current).then(() => {
					props.upDateMethods(methodsRef.current)
					props.cb(methodsRef.current)
				})
			}
		}
		setErr(errVals)
	}

	// CERRAR
	const close = () => props.cb()

	return (
		<div className={Styles.container}>
			<TextField
				variant='outlined'
				label={lang.sendMethods.whts}
				fullWidth
				helperText={err[0] && lang.sendMethods.wError}
				placeholder='+50212345678'
				type='number'
				color='primary'
				error={err[0]}
				onChange={saveOnMethods('whatsapp')}
				InputProps={{
					startAdornment: (
						<InputAdornment position='start'>
							<WhatsApp />
						</InputAdornment>
					),
				}}
			/>
			<TextField
				variant='outlined'
				label={lang.sendMethods.email}
				helperText={err[1] && lang.sendMethods.wEmail}
				fullWidth
				type='email'
				placeholder='name@example.com'
				onChange={saveOnMethods('email')}
				color='primary'
				error={err[1]}
				InputProps={{
					startAdornment: (
						<InputAdornment position='start'>
							<Email />
						</InputAdornment>
					),
				}}
			/>
			<div className={Styles.actions}>
				<Button onClick={close}>{lang.sendMethods.cancel}</Button>
				<Button onClick={validateFields}>{lang.sendMethods.btn}</Button>
			</div>
		</div>
	)
}

export default FormSendMethods
