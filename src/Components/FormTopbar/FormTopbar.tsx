// REACT
import React, {
	ChangeEvent,
	useState,
	useEffect,
	MouseEvent,
} from 'react'
import { useHistory } from 'react-router-dom'

// ASSETS
import Icon from 'Assets/brand/icon-alt.png'

// ICONOS
import Visibility from '@material-ui/icons/Visibility'
import ReceiptIcon from '@material-ui/icons/Receipt';
import MoreVert from '@material-ui/icons/MoreVert'
import Settings from '@material-ui/icons/Settings'
import Palette from '@material-ui/icons/Palette'
import Publish from '@material-ui/icons/Publish'
import Send from '@material-ui/icons/Send'
import Menu from '@material-ui/icons/Menu'

// MATERIAL
import ClickAwayListener from '@material-ui/core/ClickAwayListener'
import CircularProgress from '@material-ui/core/CircularProgress'
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer'
import IconButton from '@material-ui/core/IconButton'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'

// ESTILOS
import Styles from './FormTopbar.module.scss'

// HOOKS
import { useCompany, useStrings, useUser, useBadge } from 'Hooks/Context'

// COMPONENTES
import FormSendMethods from 'Components/FormSendMethods/FormSendMethods'
import SettingsMenu from 'Components/SettingsMenu/SettingsMenu'
import SaveOnCloud from 'Components/SaveOnCloud/SaveOnCloud'
import ShareMenu from 'Components/ShareMenu/ShareMenu'

// UTILS
import { publishForm, unPublishForm } from 'Utils/Forms'
import { showCheckoutAlert } from './Helpers/Checkout';

// ROUTER
import ROUTES from 'Env/Routes'

// ICONOS
const icons = [<Palette />, <Visibility />, <Send />, <ReceiptIcon/>]

// PROPIEDADES
interface FormTopbarProps {
	onAnswersConnection: (answersConnection?: ConnectionMethods) => unknown
	onChangeCheckoutOptions?: (options: FormCheckout) => unknown
	onChangeURL: (url: string) => Promise<void>
	onPublish: (published: boolean) => unknown
	answersConnection?: ConnectionMethods
	onTitle: (title: string) => unknown
	onSave: (ctrl: boolean) => unknown
	checkoutOptions?: FormCheckout,
	onCustomize: EmptyFunction
	defValue?: string
	public: boolean
	formQR: string
	url: string
	id: string
}

const width: number = window.innerWidth
const FormTopbar: React.FC<FormTopbarProps> = (props: FormTopbarProps) => {
	// STRINGS Y USER
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// BADGE
	const badge = useBadge()

	// HISTORY
	const history = useHistory()

	// ESTADOS DE MENU DE CONFIGURACIONES
	const [publishOptions, setPublishOptions] = useState<null | HTMLElement>(null)
	const [openTools, setOpenTools] = useState<boolean>(false)
	const openPublishOptions = Boolean(publishOptions)

	// DRAWER
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)

	// MÉTODOS DE CONEXIÓN
	const [connectionMethods, setConnectionMethods] = useState<ConnectionMethods | undefined>(
		props.answersConnection
	)

	// PUBLICAR
	const [published, setPublished] = useState<boolean>(props.public)

	// ESTADOS DE MENU DE COMPARTIR
	const [shareOptions, setShareOptions] = useState<null | HTMLElement>(null)
	const openShareOptions = Boolean(shareOptions)

	// ENVIAR URL
	const onChangeURL = (newUrl: string) => props.onChangeURL(newUrl)

	// ABRIR/CERRAR DRAWER
	const handleDrawer = (open: boolean) => () => setOpenDrawer(open)

	// ABRIR OPCIONES
	const handleTools = (open: boolean) => () => setOpenTools(open)

	// ENVIAR INPUT
	const sendTitle = (ev: ChangeEvent) => {
		const inp = ev.target as HTMLInputElement
		const val: string = inp.value
		props.onTitle(val)
	}

	// REGRESAR
	const goBack = () => history.push(ROUTES.forms)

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

		// PUBLICAR
		if (company?.id) {
			if (!published) {
				const publishMethod = (answersConnection?: ConnectionMethods) => {
					// ALERT
					window.Alert({
						...lang.newForm.publishAlert,
						type: 'window',
						customElements: loadingIcon,
						fixed: true,
					})

					// PUBLICAR
					props.onAnswersConnection(answersConnection)
					publishForm(company?.id, props.id).then(() =>
						window.Alert({
							title: lang.newForm.publishSuccess.title,
							body: '',
							type: 'confirm',
							confirmText: lang.newForm.publishSuccess.seeBtn,
							onHide: () => {
								setPublished(true)
								props.onPublish(true)
							},
							onConfirm: () =>
								window.open(`${window.location.origin}/f/${company?.url}/${props.url}`),
							customElements: (
								<p>
									{lang.newForm.publishSuccess.body}
									{': '}
									<br />
									<br />
									<a
										style={{ color: 'var(--lightblue)' }}
										rel='noopener noreferrer'
										href={`${window.location.origin}/f/${company?.url}/${props.url}`}
										target='_blank'>{`${window.location.origin}/f/${company?.url}/${props.url}`}</a>{' '}
									<br />
									<br />
									{lang.newForm.publishSuccess.see}
								</p>
							),
						})
					)
				}

				// VERIFICAR MÉTODOS DE ENVIÓ
				if (
					props.answersConnection?.whatsapp.toString().length === 0 ||
					props.answersConnection?.email.length === 0
				)
					window.Alert({
						...lang.newForm.optionsAlert,
						type: 'window',
						fixed: true,
						customElements: (
							<FormSendMethods
								companyID={company.id}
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
					onConfirm: () => {
						props.onPublish(false)
						unPublishForm(company?.id, props.id).then(() => setPublished(false))
					},
				})
			}
		}
		setOpenDrawer(false)
	}

	// ACTUALIZAR ESTADO DE PUBLICACIÓN
	useEffect(() => {
		setPublished(props.public)
		setConnectionMethods(props.answersConnection)
	}, [props])

	// ABRIR/CERRAR MENU DE PUBLICACIÓN
	const handlePublishOptionsClose = () => setPublishOptions(null)
	const handlePublishOptionsOpen = (event: MouseEvent<HTMLElement>) => {
		setPublishOptions(event.currentTarget)
		handleTools(false)()
		setOpenDrawer(false)
	}

	// ABRIR/CERRAR MENU DE COMPARTIR
	const handleShareOptionsClose = () => setShareOptions(null)
	const handleShareOptionsOpen = (event: MouseEvent<HTMLElement>) =>
		setShareOptions(event.currentTarget)

	// ABRIR MENU DE CHECKOUT
	const openCheckoutMenu = () => showCheckoutAlert(props.checkoutOptions, lang, badge, props.onChangeCheckoutOptions)

	// PREVIEW
	const openPreview = () => {
		props.onSave(false)
		window.open(`${window.location.origin}/f/${company?.url}/${props.url}`)
	}

	// BOTONES DE ACCIÓN
	const actionsList = [props.onCustomize, openPreview, handleShareOptionsOpen, openCheckoutMenu]
	const actionsExtendedList = actionsList.map((cb) => (event?: MouseEvent<HTMLElement>) => {
		cb(event!)
		setOpenDrawer(false)
	})

	return (
		<div className={Styles.container}>
			<div className={Styles.title}>
				<img src={Icon} alt='Logo' onClick={goBack} />
				<TextField defaultValue={props.defValue}
					onChange={sendTitle}
					type='text'
					id='title'
					rowsMax={2}
					placeholder={lang.newForm.title}
					multiline
					autoComplete='off'/>
				
				<SaveOnCloud onSave={props.onSave} />
			</div>
			<ClickAwayListener onClickAway={handleTools(false)}>
				<div className={Styles.actions}>
					<div
						className={`${Styles.tools} ${
							width <= 1024 ? (openTools ? Styles.openTools : Styles.closeTools) : ''
						}`}>
						{icons.map((icon: JSX.Element, key: number) => (
							<Button key={key} onClick={actionsList[key]}>
								{icon}
								{lang.newForm.topbarBtns[key]}
							</Button>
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

					{/* MENU DE COMPARTIR */}
					<ShareMenu
						onClose={handleShareOptionsClose}
						shareOptions={shareOptions}
						open={openShareOptions}
						formQR={props.formQR}
						url={props.url}
						id={props.id}
					/>

					{/* MENU DE CONFIGURACIÓN */}
					<SettingsMenu
						updateConnectionMethods={setConnectionMethods}
						onAnswersConnection={props.onAnswersConnection}
						connectionMethods={connectionMethods}
						onClose={handlePublishOptionsClose}
						publishOptions={publishOptions}
						open={openPublishOptions}
						onSave={props.onSave}
						onChangeURL={onChangeURL}
						url={props.url}
					/>

					<IconButton className={Styles.seeMore} onClick={handleTools(true)}>
						<MoreVert />
					</IconButton>
					{user?.picture && <img src={user.picture} alt='User Pic' />}
				</div>
			</ClickAwayListener>
			{width <= 850 && (
				<IconButton className={Styles.menuBtn} onClick={handleDrawer(true)}>
					<Menu />
				</IconButton>
			)}
			{width <= 850 && (
				<SwipeableDrawer
					anchor='right'
					onClose={handleDrawer(false)}
					onOpen={handleDrawer(true)}
					open={openDrawer}
					className={Styles.drawerContainer}>
					<ul className={Styles.menuDrawer}>
						{icons.map((icon: JSX.Element, key: number) => (
							<li key={`drawer_item_action_${key}`}>
								<Button onClick={actionsExtendedList[key]}>
									{icon}
									{lang.newForm.topbarBtns[key]}
								</Button>
							</li>
						))}
						<li>
							<Button onClick={handlePublishOptionsOpen}>
								<Settings />
								{lang.newForm.publishConfig}
							</Button>
						</li>
						<li>
							<Button
								className={published ? Styles.unPublish : Styles.publish}
								onClick={publishFormEvent}>
								<Publish />
								{published ? lang.newForm.unPublish : lang.newForm.publish}
							</Button>
						</li>
					</ul>
				</SwipeableDrawer>
			)}
		</div>
	)
}

export default FormTopbar
