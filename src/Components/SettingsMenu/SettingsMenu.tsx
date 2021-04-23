// REACT
import React, { ChangeEvent, useEffect, useState } from 'react'

// ESTILOS
import Styles from './SettingsMenu.module.scss'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import InputAdornment from '@material-ui/core/InputAdornment'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import Checkbox from '@material-ui/core/Checkbox'
import Menu from '@material-ui/core/Menu'
import Fade from '@material-ui/core/Fade'

// ICONOS
import WhatsApp from '@material-ui/icons/WhatsApp'
import Create from '@material-ui/icons/Create'
import Email from '@material-ui/icons/Email'
import Cloud from '@material-ui/icons/Cloud'
import Link from '@material-ui/icons/Link'

// HOOKS
import { useStrings } from 'Hooks/Context'
import { verifyEmail } from 'Utils/Auth'

// COMPONENTES
import PhoneField from 'Components/PhoneInput/PhoneInput'
import { validateURL, deleteURL } from 'Utils/Urls'

// PROPIEDADES
interface SettingsMenuProps {
	updateConnectionMethods: (answersConnection?: ConnectionMethods) => unknown
	onAnswersConnection: (answersConnection?: ConnectionMethods) => unknown
	connectionMethods?: ConnectionMethods
	publishOptions: null | HTMLElement
	onChangeURL: (url: string) => Promise<void>
	onSave: (ctrl: boolean) => unknown
	onClose: EmptyFunction
	open: boolean
	url: string
}

// ICONOS
const optionIcons = [<WhatsApp />, <Email />, <Cloud />]

const SettingsMenu = (props: SettingsMenuProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [whatsappNumber, setWhatsappNumber] = useState<string | undefined>(
		props.connectionMethods?.whatsapp.toString()
	)
	const [email, setEmail] = useState<string | undefined>(props.connectionMethods?.email)

	// ERRORES [whatsapp, email, link]
	const [errs, setErrs] = useState<[boolean, boolean, boolean]>([false, false, false])

	// REFERENCIAS
	const [formURL, setFormURL] = useState<string>(props.url)

	// ACTUALIZAR ESTADO CON PROPS
	const { url } = props
	useEffect(() => {
		setFormURL(url)
	}, [url])

	// ACTUALIZAR WHATSAPP , EMAIL
	const handlePhone = (phone: string) => setWhatsappNumber(phone)
	const handleInput = (ev: ChangeEvent<HTMLInputElement>) => setEmail(ev.target.value)

	// ACTUALIZAR NOMBRE DE FORMULARIO
	const updateFormURL = (ev: ChangeEvent<HTMLInputElement>) => setFormURL(ev.target.value)

	const changeSendMethods = (key: 'whatsapp' | 'email') => (ev: ChangeEvent<HTMLInputElement>) => {
		// ACTUALIZAR MÉTODOS DE ENVÍO
		// CHECKED
		const { checked } = ev.target

		// REMOVER
		const methods = [...(props.connectionMethods?.methods || [])].filter(
			(value: 'whatsapp' | 'email') => {
				if (!checked) return value !== key
				else return value
			}
		)

		// AGREGAR
		if (checked) {
			// WHATSAPP
			if (key === 'whatsapp') {
				if (whatsappNumber && whatsappNumber?.toString().length >= 3) {
					setErrs((prevErrs: [boolean, boolean, boolean]) => [false, false, prevErrs[2]])
					methods.push(key)
				} else setErrs((prevErrs: [boolean, boolean, boolean]) => [true, false, prevErrs[2]])
			}

			// EMAIL
			else if (key === 'email') {
				if (email && verifyEmail(email)) {
					setErrs((prevErrs: [boolean, boolean, boolean]) => [false, false, prevErrs[2]])
					methods.push(key)
				} else setErrs((prevErrs: [boolean, boolean, boolean]) => [false, true, prevErrs[2]])
			}
		}

		// ACTUALIZAR
		const updatedMethods: ConnectionMethods = {
			whatsapp: whatsappNumber ? +whatsappNumber : props.connectionMethods?.whatsapp || 0,
			email: email || props.connectionMethods?.email || '',
			methods,
		}

		props.updateConnectionMethods(updatedMethods)
		props.onAnswersConnection(updatedMethods)
		props.onSave(false)
	}

	// ACTUALIZAR PROPS
	const whatsapp = props.connectionMethods?.whatsapp
	const cEmail = props.connectionMethods?.email
	useEffect(() => {
		setEmail(cEmail)
		setWhatsappNumber(whatsapp?.toString())
	}, [whatsapp, cEmail])

	// CERRAR
	const handlePublishOptionsClose = () => {
		// ACTUALIZAR URL
		if (url !== formURL) {
			validateURL(formURL).then((validURL: boolean) => {
				if (validURL) {
					// CERRAR
					props.onClose()

					// BORRAR URL ANTERIOR
					deleteURL(url).then(() => {
						setErrs((prevErrs: [boolean, boolean, boolean]) => [prevErrs[0], prevErrs[1], false])
						props.onChangeURL(formURL)
					})
				} else setErrs((prevErrs: [boolean, boolean, boolean]) => [prevErrs[0], prevErrs[1], true])
			})
		}

		// CERRAR
		else {
			setErrs((prevErrs: [boolean, boolean, boolean]) => [prevErrs[0], prevErrs[1], false])
			props.onClose()
		}
	}

	// SHORT
	const fclt: string = `fclt.cc/${formURL}`

	return (
		<Menu
			keepMounted
			id='settings-menu'
			anchorEl={props.publishOptions}
			open={props.open}
			TransitionComponent={Fade}
			className={Styles.sendSettings}
			onClose={handlePublishOptionsClose}>
			<MenuItem className={Styles.sendItem} onKeyDown={(e) => e.stopPropagation()}>
				<TextField
					label={lang.newForm.idField}
					fullWidth
					type='text'
					color='primary'
					value={formURL}
					onChange={updateFormURL}
					className={Styles.connectionInput}
					error={errs[2]}
					helperText={errs[2] ? lang.sendMethods.wLink : undefined}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<Create />
							</InputAdornment>
						),
					}}
				/>
			</MenuItem>
			<MenuItem className={Styles.fclt} onKeyDown={(e) => e.stopPropagation()}>
				<Link />
				<a target='_blank' rel='noopener noreferrer' href={`https://${fclt}`} title={fclt}>
					{fclt}
				</a>
			</MenuItem>
			<MenuItem
				className={Styles.sendItem}
				key={`checkLabel_0`}
				onKeyDown={(e) => e.stopPropagation()}>
				<FormControlLabel
					control={
						<Checkbox
							color='primary'
							onChange={changeSendMethods('whatsapp')}
							style={{ color: '#075e54' }}
							checked={
								props.connectionMethods?.methods
									? props.connectionMethods.methods.includes('whatsapp')
									: false
							}
						/>
					}
					label={
						<div className={Styles.settingOption} style={{ color: '#075e54' }}>
							{optionIcons[0]} {lang.newForm.options[0]}
						</div>
					}
				/>
				<PhoneField
					error={errs[0]}
					variant='outlined'
					placeholder='+50235678555'
					label={lang.sendMethods.whts}
					onChange={handlePhone}
					value={whatsappNumber?.toString() || ''}
				/>
			</MenuItem>
			<MenuItem
				className={Styles.sendItem}
				key={`checkLabel_1`}
				onKeyDown={(e) => e.stopPropagation()}>
				<FormControlLabel
					control={
						<Checkbox
							color='primary'
							onChange={changeSendMethods('email')}
							style={{ color: 'var(--blue)' }}
							checked={
								props.connectionMethods?.methods
									? props.connectionMethods.methods.includes('email')
									: false
							}
						/>
					}
					label={
						<div className={Styles.settingOption} style={{ color: 'var(--blue)' }}>
							{optionIcons[1]} {lang.newForm.options[1]}
						</div>
					}
				/>
				<TextField
					variant='outlined'
					label={lang.sendMethods.email}
					fullWidth
					error={errs[1]}
					helperText={errs[1] ? lang.sendMethods.wEmail : undefined}
					placeholder='name@domain.com'
					type='email'
					onChange={handleInput}
					color='primary'
					className={Styles.connectionInput}
					value={email || ''}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<Email />
							</InputAdornment>
						),
					}}
				/>
			</MenuItem>{' '}
		</Menu>
	)
}

export default SettingsMenu
