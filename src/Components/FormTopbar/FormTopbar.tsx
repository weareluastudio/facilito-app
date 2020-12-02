// REACT
import React, { ChangeEvent, useState, useEffect, MouseEvent } from 'react'

// ASSETS
import Icon from 'Assets/brand/icon-alt.png'

// ICONOS
import Visibility from '@material-ui/icons/Visibility'
import MoreVert from '@material-ui/icons/MoreVert'
import Settings from '@material-ui/icons/Settings'
import WhatsApp from '@material-ui/icons/WhatsApp'
import Palette from '@material-ui/icons/Palette'
import Email from '@material-ui/icons/Email'
import Cloud from '@material-ui/icons/Cloud'
import Send from '@material-ui/icons/Send'

// MATERIAL
import CircularProgress from '@material-ui/core/CircularProgress'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import IconButton from '@material-ui/core/IconButton'
import MenuItem from '@material-ui/core/MenuItem'
import Checkbox from '@material-ui/core/Checkbox'
import Button from '@material-ui/core/Button'
import Fade from '@material-ui/core/Fade'
import Menu from '@material-ui/core/Menu'

// ESTILOS
import Styles from './FormTopbar.module.scss'

// HOOKS
import { useCompany, useStrings, useUser } from 'Hooks/Context'

// COMPONENTES
import FormSendMethods from 'Components/FormSendMethods/FormSendMethods'
import SaveOnCloud from 'Components/SaveOnCloud/SaveOnCloud'

// UTILS
import { publishForm, unPublishForm } from 'Utils/Forms'
import { copyToClipboard, shareLink } from 'Utils/Tools'

// ICONOS
const icons = [<Palette />, <Visibility />, <Send />]
const optionIcons = [<WhatsApp />, <Email />, <Cloud />]

// PROPIEDADES
interface FormTopbarProps {
	onAnswersConnection: (answersConnection: ConnectionMethods) => any
	answersConnection?: ConnectionMethods
	onTitle: (title: string) => any
	onSave: (ctrl: boolean) => any
	defValue?: string
	public: boolean
	id: string
}

const FormTopbar: React.FC<FormTopbarProps> = (props: FormTopbarProps) => {
	// STRINGS Y USER
	const lang = useStrings()
	const user = useUser()
	const company = useCompany()

	// ESTADO
	const [publishOptions, setPublishOptions] = useState<null | HTMLElement>(null)
	const [connectionMethods, setConnectionMethods] = useState<('whatsapp' | 'email')[]>(
		props.answersConnection?.methods || []
	)
	const [published, setPublished] = useState<boolean>(props.public)
	const openPublishOptions = Boolean(publishOptions)

	// ENVIAR INPUT
	const sendTitle = (ev: ChangeEvent) => {
		const inp = ev.target as HTMLInputElement
		const val: string = inp.value.trim()
		props.onTitle(val)
	}

	// COPIAR LINK
	const shareForm = (ev: MouseEvent) => {
		// @ts-ignore
		if (navigator.share) {
			window.Alert({
				...lang.newForm.share,
				type: 'window',
				fixed: false,
			})
			shareLink(ev, 'Facilito APP', 'Responde este formulario en Facilito-APP')
		} else
			copyToClipboard(
				ev,
				'Tu link del formulario se a copiado correctamente a tu portapapeles.',
				`${window.location.origin}/f/${company?.url}/${props.id}`
			)
	}

	// PUBLICAR FORMULARIO
	const publishFormEvent = () => {
		// GUARDAR
		props.onSave(false)

		// ANIMACIÓN
		const loadingIcon = (
			<div className={Styles.publishAnimation}>
				<CircularProgress />
				<p>{lang.newForm.publishMsg}</p>
			</div>
		)

		// ALERT
		window.Alert({
			...lang.newForm.publishAlert,
			type: 'window',
			customElements: loadingIcon,
			fixed: true,
		})

		// PUBLICAR
		if (company?.url) {
			if (!published) {
				const publishMethod = (answersConnection?: ConnectionMethods) => {
					if (answersConnection) props.onAnswersConnection(answersConnection)
					publishForm(company?.url, props.id).then(() =>
						window.Alert({
							title: lang.newForm.publishSuccess.title,
							body: '',
							type: 'confirm',
							confirmText: lang.newForm.publishSuccess.seeBtn,
							onHide: () => setPublished(true),
							onConfirm: () =>
								window.open(`${window.location.origin}/f/${company?.url}/${props.id}`),
							customElements: (
								<p>
									{lang.newForm.publishSuccess.body}
									{': '}
									<br />
									<br />
									<a
										style={{ color: 'var(--lightblue)' }}
										rel='noopener noreferrer'
										href={`${window.location.origin}/f/${company?.url}/${props.id}`}
										target='_blank'>{`${window.location.origin}/f/${company?.url}/${props.id}`}</a>{' '}
									<br />
									<br />
									{lang.newForm.publishSuccess.see}
								</p>
							),
						})
					)
				}

				// VERIFICAR MÉTODOS DE ENVIÓ
				if (!props.answersConnection?.methods)
					window.Alert({
						...lang.newForm.optionsAlert,
						type: 'window',
						fixed: true,
						customElements: (
							<FormSendMethods
								companyURL={company.url}
								id={props.id}
								cb={publishMethod}
								upDateMethods={setConnectionMethods}
							/>
						),
					})
				else publishMethod()
			}

			// MENSAJE DE ALERTA
			else {
				window.Alert({
					...lang.newForm.unPublishAlert,
					type: 'confirm',
					onConfirm: () => unPublishForm(company?.url, props.id).then(() => setPublished(false)),
				})
			}
		}
	}

	// ACTUALIZAR ESTADO DE PUBLICACIÓN
	useEffect(() => {
		setPublished(props.public)
		setConnectionMethods(props.answersConnection?.methods || [])
	}, [props])

	// CERRAR MENU DE PUBLICACIÓN
	const handlePublishOptionsClose = () => setPublishOptions(null)
	const handlePublishOptionsOpen = (event: MouseEvent<HTMLElement>) =>
		setPublishOptions(event.currentTarget)

	// PREVIEW
	const openPreview = () => window.open(`${window.location.origin}/f/${company?.url}/${props.id}`)

	// ACTUALIZAR MÉTODOS DE ENVÍO
	const changeSendMethods = (ev: ChangeEvent<HTMLInputElement>) => {
		const { checked } = ev.target
		console.log(checked)
	}

	// BOTONES DE ACCIÓN
	const actionsList = [undefined, openPreview, shareForm]

	return (
		<div className={Styles.container}>
			<div className={Styles.title}>
				<img src={Icon} alt='Logo' />
				<input
					defaultValue={props.defValue}
					onChange={sendTitle}
					type='text'
					id='title'
					placeholder={lang.newForm.title}
					autoComplete='off'
				/>
				<SaveOnCloud onSave={props.onSave} />
			</div>
			<div className={Styles.actions}>
				<div className={Styles.tools}>
					{icons.map((icon: JSX.Element, key: number) => (
						<IconButton key={key} onClick={actionsList[key]}>
							{icon}
						</IconButton>
					))}
				</div>

				{/* OPCIONES DE PUBLICACIÓN */}
				<div
					className={Styles.publishBtn}
					style={{
						backgroundColor: published ? '#ff5252' : 'var(--lightblue)',
					}}>
					<IconButton onClick={handlePublishOptionsOpen}>
						<Settings />
					</IconButton>
					<Button
						className={published ? Styles.unPublish : Styles.publish}
						onClick={publishFormEvent}>
						{published ? lang.newForm.unPublish : lang.newForm.publish}
					</Button>
				</div>
				<Menu
					keepMounted
					id='fade-menu'
					anchorEl={publishOptions}
					open={openPublishOptions}
					TransitionComponent={Fade}
					className={Styles.sendSettings}
					onClose={handlePublishOptionsClose}>
					{lang.newForm.options.map((option: string, key: number) => (
						<MenuItem onClick={handlePublishOptionsClose} key={`checkLabel_${key}`}>
							<FormControlLabel
								control={
									<Checkbox
										color='primary'
										onChange={changeSendMethods}
										style={{ color: key === 0 ? '#075e54' : key === 1 ? 'var(--blue)' : '' }}
										checked={
											key === 2
												? true
												: key === 0
												? connectionMethods.includes('whatsapp')
												: connectionMethods.includes('email')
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
						</MenuItem>
					))}
				</Menu>

				<IconButton>
					<MoreVert />
				</IconButton>
				{user?.picture && <img src={user.picture} alt='User Pic' />}
			</div>
		</div>
	)
}

export default FormTopbar
