// REACT
import React, { useState, MouseEvent, useCallback } from 'react'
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
import { Menu as MuiMenu } from '@material-ui/core'
import Snackbar from '@material-ui/core/Snackbar'
import MenuItem from '@material-ui/core/MenuItem'
import ListItem from '@material-ui/core/ListItem'
import Toolbar from '@material-ui/core/Toolbar'
import AppBar from '@material-ui/core/AppBar'
import Drawer from '@material-ui/core/Drawer'
import Badge from '@material-ui/core/Badge'
import List from '@material-ui/core/List'

// ICONOS
import NotificationsOutlined from '@material-ui/icons/NotificationsOutlined'
import InputBase from '@material-ui/core/InputBase'
import Search from '@material-ui/icons/Search'
import Person from '@material-ui/icons/Person'
import Menu from '@material-ui/icons/Menu'

// COMPONENTES
import NotificationsMenu from 'Components/NotificactionsMenu/NotificationsMenu'
import AccountMenu from 'Components/AccountMenu/AccountMenu'

// STRINGS
import {
	useBadge,
	useCompany,
	useLangCode,
	useSetBadgeCtx,
	useSetLangCodeCtx,
	useStrings,
	useUser,
} from 'Hooks/Context'

// RUTAS
import ROUTES from 'Env/Routes'

// HOOKS
import { useNotifications } from 'Hooks/Business'

// HELPERS
import {
	badgeList,
	badgePrefix,
	closeSnack,
	evaluatePath,
	resetNotificationsMenu,
	saveNotify,
} from './Helper/Tools'
import { drawerIcons, routes } from './Helper/Icons'
import { useToggleBar } from './Helper/Hooks'

const CustomAppBar = () => {
	// EMPRESA
	const company = useCompany()

	// LENGUAJE
	const lang = useStrings()
	const langCode = useLangCode()
	const setLangCode = useSetLangCodeCtx()

	// MONEDA
	const badge = useBadge()
	const setBadgeCtx = useSetBadgeCtx()

	// USUARIO
	const user = useUser()

	// HISTORIAL
	const history = useHistory()
	const path = history.location.pathname

	// ESTADO
	const [notificationList, setNotificationList] = useState<FormNotification[]>([])

	// TOPBAR
	const [showTopbar, setShowTopbar] = useState<[boolean, boolean]>(
		evaluatePath(history.location.pathname)
	)

	// BADGE
	const [badgeAnchor, setBadgeAnchor] = useState<HTMLElement | null>(null)

	// DRAWER
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)

	// SNACKS
	const [openSnack, setOpenSnack] = useState<boolean>(false)

	// MENU DE CUENTA
	const [accountMenu, setAccountMenu] = useState<HTMLElement | null>(null)
	const openAccountMenu = Boolean(accountMenu)

	// MENU DE NOTIFICACIÓN
	const [notificationsMenu, setNotificationsMenu] = useState<HTMLElement | null>(null)
	const openNotificationsMenu = Boolean(notificationsMenu)

	// CERRAR MENU DE CUENTA
	const closeAccountMenu = () => setAccountMenu(null)

	// CERRAR MENU DE NOTIFICACIONES
	const closeNotificationsMenu = () =>
		resetNotificationsMenu(setNotificationList, setNotificationsMenu)

	// ABRIR SIDE
	const openDrawerEv = () => setOpenDrawer(true)

	// ABRIR/CERRAR BADGE MENU
	const openBadgeMenu = (ev: MouseEvent<HTMLElement>) => setBadgeAnchor(ev.currentTarget)
	const closeBadgeMenu = () => setBadgeAnchor(null)

	// ABRIR MENU
	const openAccountMenuEv = (ev: MouseEvent<HTMLButtonElement>) => setAccountMenu(ev.currentTarget)

	// ABRIR MENU DE NOTIFICACIONES
	const openNotificationsMenuEv = (ev: MouseEvent<HTMLButtonElement>) =>
		setNotificationsMenu(ev.currentTarget)

	// ENVIAR A HOME
	const goToHome = () => history.push(ROUTES.forms)

	// CAMBIAR LENGUAJE
	const changeLangCode = (langCode: 'es' | 'en') => () => setLangCode(langCode)

	// OCULTAR O MOSTRAR
	useToggleBar(setShowTopbar, history)

	// CAMBIAR MONEDA
	const changeBadge = (badge: string) => () => {
		setBadgeCtx(badge)
		setBadgeAnchor(null)
	}

	// CERRAR SNACK
	const handleClose = closeSnack(setOpenSnack)

	// GUARDAR NOTIFICACIONES
	const saveNotifications = useCallback(saveNotify(setNotificationList, setOpenSnack), [])

	// HOOK DE NOTIFICACIONES
	useNotifications(saveNotifications, company?.id)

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
								<IconButton aria-label='badge' className={Styles.badge} onClick={openBadgeMenu}>
									{badge}
								</IconButton>
								<IconButton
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

					<MuiMenu
						id='badge-menu'
						anchorEl={badgeAnchor}
						keepMounted
						open={Boolean(badgeAnchor)}
						onClose={closeBadgeMenu}>
						{badgeList.map((cBadge: string, key: number) => (
							<MenuItem key={`badge_${key}`} onClick={changeBadge(`${cBadge}${badgePrefix[key]} `)}>
								<strong style={{ marginRight: '5px' }}>{cBadge}</strong>
								{badgePrefix[key]}
							</MenuItem>
						))}
					</MuiMenu>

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
