import useStrings from 'hooks/lang'
import React, { useState } from 'react'

// ESTILOS
import Styles from './style.module.scss'

// ICONS
import LocalGroceryStoreTwoToneIcon from '@mui/icons-material/LocalGroceryStoreTwoTone'
import LocalOfferTwoToneIcon from '@mui/icons-material/LocalOfferTwoTone'
import EventTwoToneIcon from '@mui/icons-material/EventTwoTone'
import StoreTwoToneIcon from '@mui/icons-material/StoreTwoTone'
import { Box, Modal } from '@mui/material'

// DATE RANGE PICKER
import { DateRange, DateRangePicker } from 'react-date-range'
import 'react-date-range/dist/styles.css' // main style file
import 'react-date-range/dist/theme/default.css' // theme css file

// PROPS
interface TableHeaderProps {
	filter: string
	style: React.CSSProperties
	setFilter: (newFilter: string) => void
	setDateRange: any
	dateRange: any
}

const TableHead: React.FC<TableHeaderProps> = ({
	filter,
	setFilter,
	style,
	setDateRange,
	dateRange,
}) => {
	// STRINGS
	const { $ } = useStrings()

	const [showDatePicker, setShowDatePicker] = useState(false)
	const [open, setOpen] = useState(false)

	const handleStoreClick = () => {
		setOpen(true)
	}

	const handleDateRangeSelect = (date: any) => {
		console.log(date)
		setDateRange([date.selection])
		// FILTRAR
		setFilter(
			`a${date.selection.endDate.getTime() / 1000}${date.selection.startDate.getTime() / 1000}`
		)
	}
	const changeFilter = (key: string) => () => {
		const sort: string = filter.substr(1)

		if (key === 'a') {
			setShowDatePicker(true)
		} else {
			// FILTRAR
			setFilter(`${key}${sort.charAt(1)}${sort.charAt(0)}`)
		}
	}

	return (
		<div className={Styles.tableHeader} style={style}>
			<strong onClick={changeFilter('p')}>
				<LocalGroceryStoreTwoToneIcon />
				{$`Producto`}
			</strong>
			<strong onClick={changeFilter('r')}>
				<LocalOfferTwoToneIcon />
				{$`
Resumen de Precio`}
			</strong>
			<div>
				<strong onClick={handleStoreClick}>
					<EventTwoToneIcon />
					{$`Fecha`}
				</strong>
				<Modal open={open} onClose={() => setOpen(false)}>
					<Box width={100}>
						<DateRange
							ranges={dateRange}
							onChange={handleDateRangeSelect}
							moveRangeOnFirstSelection={false}
							// months={2}
							direction='horizontal'
							// moveRangeOnFirstSelection={false}
							editableDateInputs={true}
						/>
					</Box>
				</Modal>
			</div>
			<strong onClick={changeFilter('a')}>
				<StoreTwoToneIcon /> {$`Almacenar`}
			</strong>
		</div>
	)
}

export default TableHead

// {showDatePicker && (
// 	<div>
// 		<DateRange
// 			ranges={[dateRange]}
// 			onChange={handleDateRangeSelect}
// 			moveRangeOnFirstSelection={false}
// 			editableDateInputs={true}
// 		/>
// 	</div>
// )}
