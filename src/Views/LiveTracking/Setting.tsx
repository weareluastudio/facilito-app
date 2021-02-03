// REACT
import React, { useEffect } from 'react'

// ESTILOS
import Styles from './Setting.module.scss'

// HOOKS
import { useCompany } from 'Hooks/Context'

// RUTAS
import ROUTES from 'Env/Routes'

// COMPONENTES

// ICONOS
import Business from '@material-ui/icons/Business'
import { useHistory } from 'react-router-dom'

const Setting = () => {
	// COMPANY
	const company = useCompany()
	
	// HISTORY
	const history = useHistory()

	useEffect(() => {
		console.log(ROUTES.settingLiveTracking, history.location.pathname)
	})

	return (
		<div className={Styles.container}>
			<section
				className={Styles.header}
				style={{
					background:
						company && company.background
							? company.background
							: 'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
				}}>
				<div className={Styles.header_info}>
					{!company?.picture ? <Business /> : <img src={company?.picture} alt={company?.name} />}
					<div className={Styles.header_info_text}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
				</div>
			</section>
			<section className={Styles.body}></section>
		</div>
	)
}

export default Setting
