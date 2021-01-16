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

// PROPIEDADES
interface SettingsMenuProps {
	updateConnectionMethods: (answersConnection?: ConnectionMethods) => any
	onAnswersConnection: (answersConnection?: ConnectionMethods) => any
	connectionMethods?: ConnectionMethods
	publishOptions: null | HTMLElement
	onChangeURL: (url: string) => Promise<void>
	onSave: (ctrl: boolean) => any
	onClose: () => any
	bitlyLink?: string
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
	const [errs, setErrs] = useState<[boolean, boolean]>([false, false])

	// REFERENCIAS
	const [formURL, setFormURL] = useState<string>(props.url)

	// ACTUALIZAR ESTADO CON PROPS
	const { url } = props
	useEffect(() => {
		setFormURL(url)
	}, [url])

	// ACTUALIZAR WHATSAPP , EMAIL
	const handleInput = (key: 'whatsapp' | 'email') => (ev: ChangeEvent<HTMLInputElement>) => {
		if (key === 'whatsapp') setWhatsappNumber(ev.target.value)
		else setEmail(ev.target.value)
	}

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
				if (whatsappNumber && whatsappNumber?.length >= 8) {
					setErrs([false, false])
					methods.push(key)
					props.onClose()
				} else setErrs([true, false])
			}

			// EMAIL
			else if (key === 'email') {
				if (email && verifyEmail(email)) {
					setErrs([false, false])
					methods.push(key)
					props.onClose()
				} else setErrs([false, true])
			}
		} else props.onClose()

		// ACTUALIZAR
		const updatedMethods: ConnectionMethods = {
			whatsapp: whatsappNumber ? parseInt(whatsappNumber) : props.connectionMethods?.whatsapp || 0,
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
			props.onChangeURL(formURL)
		}

		// CERRAR
		props.onClose()
	}

	return (
		<Menu
			keepMounted
			id='settings-menu'
			anchorEl={props.publishOptions}
			open={props.open}
			TransitionComponent={Fade}
			className={Styles.sendSettings}
			onClose={handlePublishOptionsClose}>
			<MenuItem className={Styles.sendItem}>
				<TextField
					label={lang.newForm.idField}
					fullWidth
					type='text'
					color='primary'
					value={formURL}
					onChange={updateFormURL}
					className={Styles.connectionInput}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<Create />
							</InputAdornment>
						),
					}}
				/>
			</MenuItem>
			{props.bitlyLink && (
				<MenuItem className={Styles.bitly}>
					<Link />
					<a
						target='_blank'
						rel='noopener noreferrer'
						href={props.bitlyLink}
						title={props.bitlyLink || ''}>
						{props.bitlyLink}
					</a>
				</MenuItem>
			)}

			{lang.newForm.options.map((option: string, key: number) => (
				<MenuItem className={Styles.sendItem} key={`checkLabel_${key}`}>
					<FormControlLabel
						control={
							<Checkbox
								color='primary'
								onChange={changeSendMethods(key === 0 ? 'whatsapp' : 'email')}
								style={{ color: key === 0 ? '#075e54' : key === 1 ? 'var(--blue)' : '' }}
								checked={
									props.connectionMethods?.methods
										? key === 2
											? true
											: key === 0
											? props.connectionMethods.methods.includes('whatsapp')
											: props.connectionMethods.methods.includes('email')
										: key === 2
								}
								disabled={key === 2 ? true : undefined}
							/>
						}
						label={
							<div
								className={Styles.settingOption}
								style={{ color: key === 0 ? '#075e54' : key === 1 ? 'var(--blue)' : '' }}>
								{optionIcons[key]} {option}
							</div>
						}
					/>
					{key !== 2 && (
						<TextField
							variant='outlined'
							label={key === 0 ? lang.sendMethods.whts : lang.sendMethods.email}
							fullWidth
							error={errs[key]}
							helperText={
								errs[key]
									? key === 0
										? lang.sendMethods.wError
										: lang.sendMethods.wEmail
									: undefined
							}
							placeholder={key === 0 ? '+50212345678' : 'name@example.com'}
							type={key === 0 ? 'number' : 'email'}
							onChange={handleInput(key === 0 ? 'whatsapp' : 'email')}
							color='primary'
							className={Styles.connectionInput}
							value={key === 0 ? whatsappNumber || '' : email || ''}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										{key === 0 ? <WhatsApp /> : <Email />}
									</InputAdornment>
								),
							}}
						/>
					)}
				</MenuItem>
			))}
		</Menu>
	)
}

export default SettingsMenu
