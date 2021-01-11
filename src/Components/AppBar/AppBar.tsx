// REACT
import React, { useState, MouseEvent, useEffect, useCallback, SyntheticEvent } from 'react'
import { useHistory, Link } from 'react-router-dom'

// ESTILOS
import Styles from './AppBar.module.scss'

// ASSETS
import Logo from 'Assets/brand/logo.png'
import EsFlag from 'Assets/icons/es.png'
import EnFlag from 'Assets/icons/us.png'

// MATERIAL
import ListItemText from '@material-ui/core/ListItemText'
import ListItemIcon from '@material-ui/core/ListItemIcon'
import IconButton from '@material-ui/core/IconButton'
import Snackbar from '@material-ui/core/Snackbar'
import ListItem from '@material-ui/core/ListItem'
import Toolbar from '@material-ui/core/Toolbar'
import AppBar from '@material-ui/core/AppBar'
import Drawer from '@material-ui/core/Drawer'
import Badge from '@material-ui/core/Badge'
import List from '@material-ui/core/List'

// ICONOS
import NotificationsOutlined from '@material-ui/icons/NotificationsOutlined'
import ShoppingCart from '@material-ui/icons/ShoppingCart'
import Description from '@material-ui/icons/Description'
import InputBase from '@material-ui/core/InputBase'
import Search from '@material-ui/icons/Search'
import Person from '@material-ui/icons/Person'
import Event from '@material-ui/icons/Event'
import Menu from '@material-ui/icons/Menu'

// COMPONENTES
import NotificationsMenu from 'Components/NotificactionsMenu/NotificationsMenu'
import AccountMenu from 'Components/AccountMenu/AccountMenu'

// STRINGS
import { useCompany, useLangCode, useSetLangCodeCtx, useStrings, useUser } from 'Hooks/Context'

// RUTAS
import ROUTES from 'Env/Routes'
import { useNotifications } from 'Hooks/Business'

const evaluatePath: (path: string) => [boolean, boolean] = (path: string) => {
	// MOSTRAR
	if (/\/f\/.+\/respuestas/.test(path)) return [true, false]
	else if (/\/f\/.+\/.+$/.test(path)) return [false, false]
	else if (path === '/formularios') return [true, false]
	else if (/\/f\/(.+)$/.test(path)) return [true, false]
	else if (path === '/productos') return [true, false]
	else if (/\/p\/(.+)$/.test(path)) return [true, false]
	else if (/\/e\/editar/.test(path)) return [true, false]
	else if (/\/calendario$/.test(path)) return [true, false]
	else if (/\/productos$/.test(path)) return [true, false]
	// OCULTAR
	else return [false, true]
}

// ICONOS
const drawerIcons = [<Description />, <ShoppingCart />, <Event />]
const routes = [ROUTES.forms, ROUTES.products, ROUTES.calendar]

const CustomAppBar = () => {
	// STRINGS Y USER
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// HISTORIAL
	const history = useHistory()
	const path = history.location.pathname

	// ESTADO
	const [notificationList, setNotificationList] = useState<FormNotification[]>([])
	const [showTopbar, setShowTopbar] = useState<[boolean, boolean]>(
		evaluatePath(history.location.pathname)
	)
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)

	// SNACKS
	const [openSnack, setOpenSnack] = useState<boolean>(false)

	// MENU DE CUENTA
	const [accountMenu, setAccountMenu] = useState<HTMLElement | null>(null)
	const openAccountMenu = Boolean(accountMenu)

	// MENU DE NOTIFICACIÓN
	const [notificationsMenu, setNotificationsMenu] = useState<HTMLElement | null>(null)
	const openNotificationsMenu = Boolean(notificationsMenu)

	// CERRAR
	const closeAccountMenu = () => setAccountMenu(null)
	const closeNotificationsMenu = () => {
		setNotificationList([])
		setNotificationsMenu(null)
	}

	// ABRIR SIDE
	const openDrawerEv = () => setOpenDrawer(true)

	// ABRIR MENU
	const openAccountMenuEv = (ev: MouseEvent<HTMLButtonElement>) => setAccountMenu(ev.currentTarget)
	const openNotificationsMenuEv = (ev: MouseEvent<HTMLButtonElement>) =>
		setNotificationsMenu(ev.currentTarget)

	// ENVIAR A HOME
	const goToHome = () => {
		history.push(ROUTES.forms)
	}

	// CAMBIAR LENGUAJE
	const langCode = useLangCode()
	const setLangCode = useSetLangCodeCtx()
	const changeLangCode = (langCode: 'es' | 'en') => () => setLangCode(langCode)

	// OCULTAR O MOSTRAR
	useEffect(() => {
		// LISTENER
		let listener = history.listen((location) => {
			const path: string = location.pathname
			setShowTopbar(evaluatePath(path))
		})

		// LIMPIAR
		return () => {
			listener()
		}
	}, [history])

	// CERRAR SNACK
	const handleClose = (_event: SyntheticEvent | MouseEvent, reason?: string) => {
		if (reason === 'clickaway') return
		setOpenSnack(false)
	}

	// GUARDAR NOTIFICACIONES
	const saveNotifications = useCallback((notifications: FormNotification[]) => {
		// ACTUALIZAR
		setNotificationList((prevList: FormNotification[]) => {
			const notifyListCopy = [...prevList]
			notifications.forEach((not: FormNotification) => notifyListCopy.unshift(not))
			if (notifyListCopy[0] && notifyListCopy[0].body) setOpenSnack(true)
			return notifyListCopy
		})
	}, [])

	// HOOK DE NOTIFICACIONES
	useNotifications(saveNotifications, company?.url)

	// CERRAR
	const toggleDrawer = () => setOpenDrawer(false)

	return (
		<>
			{showTopbar[0] && (
				<>
					<AppBar position='static' className={Styles.container}>
						<Toolbar>
							<div className={Styles.brand}>
								<IconButton
									edge='start'
									className={Styles.menuButton}
									onClick={openDrawerEv}
									color='inherit'
									aria-label='drawer'>
									<Menu />
								</IconButton>
								<img src={Logo} alt='Logo' onClick={goToHome} />
							</div>

							{showTopbar[1] && (
								<div className={Styles.search}>
									<div className={Styles.searchIcon}>
										<Search />
									</div>
									<InputBase
										placeholder={lang.appBar.search}
										type='search'
										className={Styles.searchInp}
										inputProps={{ 'aria-label': 'search' }}
									/>
								</div>
							)}

							<div className={Styles.actions}>
								<IconButton
									value='langCode'
									aria-label='langCode'
									className={Styles.langCode}
									onClick={changeLangCode(langCode === 'es' ? 'en' : 'es')}>
									<img src={langCode === 'es' ? EsFlag : EnFlag} alt='Flag' />
								</IconButton>
								<IconButton
									aria-label='notifications'
									color='inherit'
									onClick={openNotificationsMenuEv}>
									<Badge badgeContent={notificationList.length || 0} color='secondary'>
										<NotificationsOutlined />
									</Badge>
								</IconButton>
								<IconButton
									edge='end'
									aria-label='account'
									aria-haspopup='true'
									onClick={openAccountMenuEv}>
									{user?.picture ? <img src={user.picture} alt='UserPic' /> : <Person />}
								</IconButton>
							</div>
						</Toolbar>
						<AccountMenu onClose={closeAccountMenu} open={openAccountMenu} anchorEl={accountMenu} />
						<NotificationsMenu
							notifications={notificationList}
							onClose={closeNotificationsMenu}
							open={openNotificationsMenu}
							anchorEl={notificationsMenu}
						/>
					</AppBar>

					<Snackbar
						anchorOrigin={{
							vertical: 'bottom',
							horizontal: 'right',
						}}
						className={Styles.snack}
						open={openSnack}
						autoHideDuration={6000}
						onClose={handleClose}
						message={notificationList[0]?.body}
					/>

					<Drawer anchor='left' open={openDrawer} onClose={toggleDrawer}>
						<div className={Styles.drawer}>
							<img src={Logo} alt='Brand' />
							<List>
								{lang.appBar.routes.map((route: string, index: number) => (
									<Link to={routes[index]} key={route} onClick={toggleDrawer}>
										<ListItem
											className={
												path.includes(route.toLowerCase())
													? `${Styles.listItem} ${Styles.activeRoute}`
													: Styles.listItem
											}
											button>
											<ListItemText primary={route} />
											<ListItemIcon>{drawerIcons[index]}</ListItemIcon>
										</ListItem>
									</Link>
								))}
							</List>
						</div>
					</Drawer>
				</>
			)}
		</>
	)
}

export default CustomAppBar
