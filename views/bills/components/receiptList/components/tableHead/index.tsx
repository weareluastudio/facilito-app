// REACT
import React from 'react'

// ESTILOS
import Styles from './style.module.scss'

// STRINGS
import useStrings from 'hooks/lang'

// ICONS
import PersonOutlineTwoToneIcon from '@mui/icons-material/PersonOutlineTwoTone'
import PaymentTwoTone from '@mui/icons-material/PaymentTwoTone'
import StorefrontTwoToneIcon from '@mui/icons-material/StorefrontTwoTone'
import PaidTwoTone from '@mui/icons-material/PaidTwoTone'
import EventTwoToneIcon from '@mui/icons-material/EventTwoTone'
import CreditScoreTwoTone from '@mui/icons-material/CreditScoreTwoTone'

// PROPS
interface TableHeaderProps {
	filter: string
	style: React.CSSProperties
	setFilter: (newFilter: string) => void
}
const TableHeader: React.FC<TableHeaderProps> = ({ filter, setFilter, style }) => {
	// STRINGS
	const { $ } = useStrings()

	// CAMBIAR FILTRO
	const changeFilter = (key: string) => () => {
		const sort: string = filter.substr(1)

		// FILTRAR
		setFilter(`${key}${sort.charAt(1)}${sort.charAt(0)}`)
	}

	return (
		<div className={Styles.tableHeader} style={style}>
			<strong onClick={changeFilter('n')}>
				<StorefrontTwoToneIcon />
				{$`Tienda`}
			</strong>
			<strong onClick={changeFilter('i')}>
				<PersonOutlineTwoToneIcon />
				{$`Cliente`}
			</strong>
			<strong onClick={changeFilter('o')}>
				<EventTwoToneIcon />
				{$`Fecha`}
			</strong>
			<strong onClick={changeFilter('d')}>
				<PaymentTwoTone />
				{$`Método de pago`}
			</strong>
			<strong onClick={changeFilter('c')}>
				<PaidTwoTone />
				{$`Total`}
			</strong>
			<strong onClick={changeFilter('s')}>
				<CreditScoreTwoTone />
				{$`Acciones`}
			</strong>
		</div>
	)
}

export default TableHeader
