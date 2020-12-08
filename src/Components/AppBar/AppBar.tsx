// REACT
import React, { useState, MouseEvent, useEffect } from 'react'
import { useHistory } from 'react-router-dom'

// ESTILOS
import Styles from './AppBar.module.scss'

// ASSETS
import Logo from 'Assets/brand/logo.png'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import Toolbar from '@material-ui/core/Toolbar'
import AppBar from '@material-ui/core/AppBar'
import Badge from '@material-ui/core/Badge'

// ICONOS
import NotificationsOutlined from '@material-ui/icons/NotificationsOutlined'
import InputBase from '@material-ui/core/InputBase'
import Search from '@material-ui/icons/Search'
import Person from '@material-ui/icons/Person'
import Menu from '@material-ui/icons/Menu'

// COMPONENTES
import AccountMenu from 'Components/AccountMenu/AccountMenu'

// STRINGS
import { useCompany, useStrings, useUser } from 'Hooks/Context'

// RUTAS
import ROUTES from 'Env/Routes'
import { useNotifications } from 'Hooks/Business'

const CustomAppBar = () => {
	// STRINGS Y USER
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// ESTADO
	const [notificationList, setNotificationList] = useState<FormNotification[]>([])
	const [accountMenu, setAccountMenu] = useState<HTMLElement | null>(null)
	const [showTopbar, setShowTopbar] = useState<boolean>(false)
	const openAccountMenu = Boolean(accountMenu)

	// HISTORIAL
	const history = useHistory()

	// CERRAR
	const closeAccountMenu = () => setAccountMenu(null)

	// ABRIR MENU
	const openAccountMenuEv = (ev: MouseEvent<HTMLButtonElement>) => setAccountMenu(ev.currentTarget)

	// ENVIAR A HOME
	const goToHome = () => {
		history.push(ROUTES.forms)
	}

	// OCULTAR O MOSTRAR
	useEffect(() => {
		// LISTENER
		let listener = history.listen((location) => {
			const path: string = location.pathname
			const answers = /\/f\/.+\/respuestas/.test(path)

			// MOSTRAR
			if (answers) setShowTopbar(true)
			else if (path === '/formularios') setShowTopbar(true)
			// OCULTAR
			else setShowTopbar(false)
		})

		// LIMPIAR
		return () => {
			listener()
		}
	}, [history])

	// NOTIFICACIONES
	useNotifications(setNotificationList, company?.url)

	console.log(notificationList)

	return (
		<>
			{showTopbar && (
				<AppBar position='static' className={Styles.container}>
					<Toolbar>
						<div className={Styles.brand}>
							<IconButton
								edge='start'
								className={Styles.menuButton}
								color='inherit'
								aria-label='drawer'>
								<Menu />
							</IconButton>
							<img src={Logo} alt='Logo' onClick={goToHome} />
						</div>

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

						<div className={Styles.actions}>
							<IconButton aria-label='notifications' color='inherit'>
								<Badge badgeContent={17} color='secondary'>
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
				</AppBar>
			)}
		</>
	)
}

export default CustomAppBar
