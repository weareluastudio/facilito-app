// REACT
import React from 'react'

// ESTILOS
import Styles from './Topbar.module.scss'

// ICONOS
import { NotificationsOutlined, Search } from '@material-ui/icons'

// IMAGENES
import logo from 'Assets/brand/logo.png'
import InputFA from './../ButtonFacilito/InputFacilito'
import { useUser } from 'Hooks/Context'

// INTERFACE PROPS
interface TopbarProps {
	search: boolean
}

const Topbar: React.FC<TopbarProps> = (props: TopbarProps) => {
	const user = useUser()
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
			{props.search ? <InputFA placeholder='Busqueda' width='569px' icon={<Search />} /> : <div />}
			<div className={Styles.cont_2}>
				<NotificationsOutlined style={{ width: '35px', height: '35px', marginRight: '25px' }} />
				<img src={user?.picture || ''} alt='cliente' />
			</div>
		</div>
	)
}

export default Topbar
