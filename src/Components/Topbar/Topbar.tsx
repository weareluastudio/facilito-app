// REACT
import React, { MouseEvent, useState } from 'react'

// ESTILOS
import Styles from './Topbar.module.scss'

// ICONOS
import { NotificationsOutlined, Search } from '@material-ui/icons'

// IMAGENES
import logo from 'Assets/brand/logo.png'
import InputFA from './../ButtonFacilito/InputFacilito'
import { useUser } from 'Hooks/Context'
import AccountMenu from 'Components/AccountMenu/AccountMenu'
import { useHistory } from 'react-router-dom'
import ROUTES from './../../Env/Routes'

// INTERFACE PROPS
interface TopbarProps {
	search: boolean
}

const Topbar: React.FC<TopbarProps> = (props: TopbarProps) => {
	// ESTADO
	const [accountMenu, setAccountMenu] = useState<HTMLElement | null>(null)
	const openAccountMenu = Boolean(accountMenu)

	// HISTORIAL
	const history = useHistory()

	// CERRAR
	const closeAccountMenu = () => setAccountMenu(null)

	// ABRIR MENU
	const openAccountMenuEv = (ev: MouseEvent<HTMLImageElement>) => setAccountMenu(ev.currentTarget)

	// ENVIAR A HOME
	const sendFormularios = () => {
		history.push(ROUTES.forms)
	}

	const user = useUser()
	return (
		<div className={Styles.container}>
			<div className={Styles.cont_1}>
				<div className={Styles.menu}>
					<span />
					<span />
					<span />
				</div>
				<img src={logo} alt='Facilito App' onClick={sendFormularios} />
			</div>
			{props.search ? <InputFA placeholder='Busqueda' width='569px' icon={<Search />} /> : <div />}
			<div className={Styles.cont_2}>
				<NotificationsOutlined style={{ width: '35px', height: '35px', marginRight: '25px' }} />
				<img src={user?.picture || ''} alt='cliente' onClick={openAccountMenuEv} />
				<AccountMenu onClose={closeAccountMenu} open={openAccountMenu} anchorEl={accountMenu} />
			</div>
		</div>
	)
}

export default Topbar
