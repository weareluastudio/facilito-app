// REACT
import React from 'react'

// ESTILOS
import Styles from './SocialLogin.module.scss'

// COMPONENTES
import Button from '@material-ui/core/Button'

// STRINGS
import { useStrings } from 'Hooks/Context'

// ICONOS
import Facebook from '@material-ui/icons/Facebook'
import Email from '@material-ui/icons/Email'

// ICONOS
const icons = [<Facebook />, <Email />]

const SocialLogin = () => {
	// STRINGS
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			<Button>
				{icons[0]}
				{lang.login.facebook}
			</Button>
			<Button>
				{icons[1]}
				{lang.login.google}
			</Button>
		</div>
	)
}

export default SocialLogin
