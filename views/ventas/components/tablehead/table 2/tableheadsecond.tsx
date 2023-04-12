import useStrings from 'hooks/lang'
import React from 'react'

// ESTILOS
import Styles from './style.module.scss'

// ICONS
import LocalGroceryStoreTwoToneIcon from '@mui/icons-material/LocalGroceryStoreTwoTone'
import LocalOfferTwoToneIcon from '@mui/icons-material/LocalOfferTwoTone'
import EventTwoToneIcon from '@mui/icons-material/EventTwoTone'
import StoreTwoToneIcon from '@mui/icons-material/StoreTwoTone'

// PROPS
interface TableHeaderProps {
	filter: string
	style: React.CSSProperties
	setFilter: (newFilter: string) => void
}

const TableHead: React.FC<TableHeaderProps> = ({ filter, setFilter, style }) => {
	// STRINGS
	const { $ } = useStrings()

	const changeFilter = (key: string) => () => {
		const sort: string = filter.substr(1)

		// FILTRAR
		setFilter(`${key}${sort.charAt(1)}${sort.charAt(0)}`)
	}

	return (
		<div className={Styles.tableHeader} style={style}>
			<strong onClick={changeFilter('p')}>
				<LocalGroceryStoreTwoToneIcon />
				{$`Producto`}
			</strong>
			<strong onClick={changeFilter('r')}>
				<LocalOfferTwoToneIcon />
				{$`Producción`}
			</strong>
			<strong onClick={changeFilter('f')}>
				<EventTwoToneIcon />
				{$`Fecha`}
			</strong>
			<strong onClick={changeFilter('a')}>
				<StoreTwoToneIcon /> {$`Cliente`}
			</strong>
			<strong onClick={changeFilter('a')}>
				<StoreTwoToneIcon /> {$`Almacenar`}
			</strong>
		</div>
	)
}

export default TableHead
