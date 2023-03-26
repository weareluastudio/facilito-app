import React, { useEffect, useState } from 'react'

// MATERIAL
import TableContainer from '@mui/material/TableContainer'
import Paper from '@mui/material/Paper'

// react-window
import { FixedSizeList as List } from 'react-window'
import TableHead from '../tablehead/table 1/TableHead'
import TableBody from '../tablebody/table 1/tableBody'

import Styles from './style.module.scss'

interface ProductListProps {
	filter: string
	setFilter: (newFilter: string) => void
	data: StockHistoryCollection[]
	pdata: Product[]
	arraydata: StockHistoryCollection[]
}
const Table: React.FC<ProductListProps> = ({ filter, setFilter, data, pdata, arraydata }) => {
	const [filteredData, setFilteredData] = useState<StockHistoryCollection[]>(data)
	const [dateRange, setDateRange] = useState<
		{
			startDate: Date | undefined
			endDate: Date | undefined
			key: string
		}[]
	>([
		{
			startDate: undefined,
			endDate: undefined,
			key: 'selection',
		},
	])

	useEffect(() => {
		console.log('Data: ', data)
		console.log('DateRange: ', dateRange)
		if (
			data &&
			dateRange[0].startDate &&
			dateRange[0].endDate &&
			dateRange[0].startDate < dateRange[0].endDate
		) {
			const temp = [...data]?.filter((item: any) => {
				console.log('Item: ', item)
				console.log('Date: ', item.date.toDate())
				return (
					(!dateRange[0].startDate || item.date.toDate() >= dateRange[0].startDate) &&
					(!dateRange[0].endDate || item.date.toDate() <= dateRange[0].endDate)
				)
			})
			setFilteredData(temp)
		} else {
			setFilteredData(data)
		}
	}, [data, dateRange])

	return (
		<div id='printable' className={Styles.container}>
			<TableContainer component={Paper} style={{ backgroundColor: 'rgb(252, 252, 252)' }}>
				<List
					height={272}
					itemSize={68}
					width='100%'
					className={Styles.listContainer}
					itemCount={filteredData.length === 0 ? 4 : filteredData.length + 1}>
					{({ index, style }) => (
						<>
							{index === 0 ? (
								<TableHead
									style={style}
									key='header_00'
									filter={filter}
									setFilter={setFilter}
									dateRange={dateRange}
									setDateRange={setDateRange}
								/>
							) : (
								data && (
									<TableBody
										startDate={dateRange[0].startDate}
										endDate={dateRange[0].endDate}
										data={filteredData[index - 1]}
										style={style}
										pdata={pdata}
										arraydata={arraydata}
									/>
								)
							)}
						</>
					)}
				</List>
			</TableContainer>
		</div>
	)
}

export default Table
