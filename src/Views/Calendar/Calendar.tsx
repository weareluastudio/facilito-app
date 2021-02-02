// REACT
import React from 'react'

// ESTILOS
import Styles from './Calendar.module.scss'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// ICONOS
import Business from '@material-ui/icons/Business'

// COMPONENTES
import Calendar from 'Components/Calendar/Calendar'

const CalendarView = () => {
	// COMPANY y STRINGS
	const company = useCompany()
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			<div
				className={Styles.header}
				style={{
					background:
						company && company.background
							? company.background
							: 'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
				}}>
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
