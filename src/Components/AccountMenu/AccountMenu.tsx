// REACT
import React from 'react'

// ESTILOS
import Styles from './AccountMenu.module.scss'

// MATERIAL
import MenuItem from '@material-ui/core/MenuItem'
import Menu from '@material-ui/core/Menu'

// ICONOS
import ExitToApp from '@material-ui/icons/ExitToApp'
import Settings from '@material-ui/icons/Settings'

// HOOKS
import { useStrings } from 'Hooks/Context'

// UTILS
import { logout } from 'Utils/Auth'

// HOOKS
import { useHistory } from 'react-router-dom'
import ROUTES from 'Env/Routes'

// PROPS
interface AccountMenuProps {
	anchorEl: HTMLElement | null
	onClose: EmptyFunction
	open: boolean
}

const AccountMenu: React.FC<AccountMenuProps> = (props: AccountMenuProps) => {
	// STRINGS
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// CERRAR SESIÓN
	const logoutEv = () => {
		logout().then(() => history.push('/cuenta'))
		props.onClose()
	}

	// IR SETTINGS
	const goToSettings = () => {
		history.push(ROUTES.edit)
		props.onClose()
	}

	return (
		<Menu
			keepMounted
			anchorEl={props.anchorEl}
			open={props.open}
			onClose={props.onClose}
			id='account-menu'
			className={Styles.container}>
			<MenuItem onClick={goToSettings}>
				<Settings style={{ marginRight: '10px' }} />
				{lang.forms.accountMenuOptions[1]}
			</MenuItem>
			<MenuItem onClick={logoutEv}>
				<ExitToApp style={{ marginRight: '10px' }} />
				{lang.forms.accountMenuOptions[0]}
			</MenuItem>
		</Menu>
	)
}

export default AccountMenu
