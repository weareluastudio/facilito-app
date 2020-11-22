// REACT
import React from 'react'

// ESTILOS
import Styles from './SocialLogin.module.scss'

// COMPONENTES
import Button from '@material-ui/core/Button'

// ASSETS
import Google from 'Assets/icons/google.svg'

// STRINGS
import { useStrings } from 'Hooks/Context'

// ICONOS
import Facebook from '@material-ui/icons/Facebook'

// AUTH
import { facebookSigning, googleSigning } from 'Utils/Auth'
import { onError } from 'Utils/Tools'

// ICONOS
const icons = [<Facebook />]

const SocialLogin = () => {
	// STRINGS
	const lang = useStrings()

	// LOGINS
	const fbSigning = () => facebookSigning(onError)
	const gSigning = () => googleSigning(onError)

	return (
		<div className={Styles.container}>
			<Button onClick={fbSigning}>
				{icons[0]}
				{lang.login.facebook}
			</Button>
			<Button onClick={gSigning}>
				<img src={Google} alt='Google Logo' />
				{lang.login.google}
			</Button>
		</div>
	)
}

export default SocialLogin
