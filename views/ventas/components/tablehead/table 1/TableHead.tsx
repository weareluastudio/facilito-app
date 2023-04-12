import useStrings from 'hooks/lang'
import React from 'react'

// ESTILOS
import Styles from './style.module.scss'

// ICONS
import LocalGroceryStoreTwoToneIcon from '@mui/icons-material/LocalGroceryStoreTwoTone'
import LocalOfferTwoToneIcon from '@mui/icons-material/LocalOfferTwoTone'
import EventTwoToneIcon from '@mui/icons-material/EventTwoTone'
import StoreTwoToneIcon from '@mui/icons-material/StoreTwoTone'
import SettingsTwoTone from '@mui/icons-material/SettingsTwoTone'

// PROPS
interface TableHeaderProps {
	filter: string
	style: React.CSSProperties
	setFilter: (newFilter: string) => void
	setDateRange: React.Dispatch<React.SetStateAction<DateRangeState>>
	setOpen: () => void
}

const TableHead: React.FC<TableHeaderProps> = ({ style, setOpen }) => {
	// STRINGS
	const { $ } = useStrings()

	return (
		<>
			<div className={Styles.tableHeader} style={style}>
				<strong>
					<LocalGroceryStoreTwoToneIcon />
					{$`Producto`}
				</strong>
				<strong>
					<LocalOfferTwoToneIcon />
					{$`
Resumen de Precio`}
				</strong>
				<strong onClick={setOpen}>
					<EventTwoToneIcon />
					{$`Fecha`}
				</strong>
				<strong>
					<StoreTwoToneIcon /> {$`Almacenar`}
				</strong>
				<strong>
					<SettingsTwoTone />
				</strong>
			</div>
		</>
	)
}

export default TableHead
