import React, { useEffect, useState } from 'react'

// MATERIAL
import TableContainer from '@mui/material/TableContainer'
import Paper from '@mui/material/Paper'

// react-window
import { FixedSizeList as List } from 'react-window'
import TableHead from '../tablehead/table 1/TableHead'
import TableBody from '../tablebody/table 1/tableBody'

import Styles from './style.module.scss'
import { DateRangePicker } from 'rsuite'

import Close from '@mui/icons-material/Close'
import { DateRange } from 'rsuite/esm/DateRangePicker'

interface ProductListProps {
	filter: string
	setFilter: (newFilter: string) => void
	data: StockHistoryCollection[]
	productData: Product[]
	arraydata: StockHistoryCollection[]
}

const Table: React.FC<ProductListProps> = ({ filter, setFilter, data, productData, arraydata }) => {
	const [filteredData, setFilteredData] = useState<StockHistoryCollection[]>(data)
	const [dateRange, setDateRange] = useState<DateRangeState>({
		startDate: undefined,
		endDate: undefined,
	})

	const [open, setOpen] = useState(false)

	const handleStoreClick = () => {
		setOpen((prev) => !prev)
	}
	const handleDateRangeChange = (value: DateRange | null) => {
		setDateRange({
			startDate: value?.[0],
			endDate: value?.[1],
		})
	}

	useEffect(() => {
		console.log('Data: ', data)
		console.log('DateRange: ', dateRange)
		if (
			data &&
			dateRange.startDate &&
			dateRange.endDate &&
			dateRange.startDate < dateRange.endDate
		) {
			const temp = [...data]?.filter((item: StockHistoryCollection) => {
				console.log('Item: ', item)
				console.log('Date: ', item.date.toDate())
				return (
					(!dateRange.startDate || item.date.toDate() >= dateRange.startDate) &&
					(!dateRange.endDate || item.date.toDate() <= dateRange.endDate)
				)
			})
			setFilteredData(temp)
		} else {
			setFilteredData(data)
		}
	}, [data, dateRange])

	return (
		<>
			{open && (
				<div className={Styles.datepicker}>
					<DateRangePicker
						appearance={'subtle'}
						placement={'bottomEnd'}
						preventOverflow
						cleanable
						placeholder='select date range'
						className={Styles.date}
						onChange={handleDateRangeChange}
					/>
					<Close
						onClick={() => {
							setOpen(false)
						}}
					/>
				</div>
			)}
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
										setOpen={handleStoreClick}
										style={style}
										key='header_00'
										filter={filter}
										setFilter={setFilter}
										setDateRange={setDateRange}
									/>
								) : (
									data && (
										<TableBody
											startDate={dateRange.startDate}
											endDate={dateRange.endDate}
											data={filteredData[index - 1]}
											style={style}
											pdata={productData}
											arraydata={arraydata}
										/>
									)
								)}
							</>
						)}
					</List>
				</TableContainer>
			</div>
		</>
	)
}

export default Table
