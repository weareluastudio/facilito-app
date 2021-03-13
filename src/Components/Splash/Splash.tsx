// REACT
import React from 'react'

// ESTILOS
import Styles from './Splash.module.scss'

// ASSETS
import Logo from 'Assets/brand/logo.png'

// PROPS
interface SplashProps {
	hide: boolean
}

const Splash = (props: SplashProps) => {
	return (
		<div style={props.hide ? { opacity: 0 } : undefined} className={Styles.container}>
			<div className={Styles.content}>
				<div className={Styles.header}>
					<img src={Logo} alt='Logo' />
				</div>
				<div className={Styles.blocks}>
					<div className={Styles.block} />
					<div className={Styles.block} />
				</div>
			</div>
		</div>
	)
}

export default Splash
