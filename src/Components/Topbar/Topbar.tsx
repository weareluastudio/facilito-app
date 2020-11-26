// REACT
import React from 'react'

// ESTILOS
import Styles from './Topbar.module.scss'

// ICONOS
import { NotificationsOutlined } from '@material-ui/icons'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// IMAGENES
import logo from 'Assets/brand/logo.png'

// INTERFACE PROPS
interface TopbarProps {
	search: boolean
}

const Topbar: React.FC<TopbarProps> = (props: TopbarProps) => {
	return (
		<div className={Styles.container}>
			<div className={Styles.cont_1}>
				<div className={Styles.menu}>
					<span />
					<span />
					<span />
				</div>
				<img src={logo} alt='Facilito App' />
			</div>
			{props.search ? <ButtonFA name='Facilito' /> : <div />}
			<div className={Styles.cont_2}>
				<NotificationsOutlined style={{ width: '35px', height: '35px', marginRight: '25px' }} />
				<img src='https://i.ytimg.com/vi/OogZfDEnhr4/maxresdefault.jpg' alt='cliente' />
			</div>
		</div>
	)
}

export default Topbar
