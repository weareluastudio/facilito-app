// REACT
import React, { useState, useEffect } from 'react'

// ESTILOS
import Styles from './Calendar.module.scss'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// ICONOS
import Business from '@material-ui/icons/Business'

// COMPONENTES
import Calendar from 'Components/Calendar/Calendar'

const CalendarView = () => {
	// ESTADO
	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
	})

	// COMPANY y STRINGS
	const company = useCompany()
	const lang = useStrings()

	useEffect(() => {
		const config: BackgroundProfile = {}
		if (company) {
			// transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box
			if (company.background === 'none' && company.backgroundImage) {
				config.backgroundImage = `url(${company.backgroundImage})`
				config.backgroundSize = 'cover'
			} else if (
				company.background &&
				(company.background !== 'none' || company.backgroundImage === 'none')
			) {
				config.background = company.background
			} else {
				config.background =
					'transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box'
			}
			setBackgroundProfile({ ...config })
		}
	}, [company])

	return (
		<div className={Styles.container}>
			<div className={Styles.header} style={backgroundProfile}>
				{company?.picture ? <img src={company.picture} alt='Company' /> : <Business />}
				<div className={Styles.businessDescription}>
					<h1>{company?.name}</h1>
					<p>{company?.category}</p>
				</div>
			</div>
			<div className={Styles.info}>
				<h2>{lang.calendar.title}</h2>
				<p>{lang.calendar.text + company?.name}.</p>
			</div>
			<div className={Styles.calendar}>
				<Calendar />
			</div>
		</div>
	)
}

export default CalendarView
