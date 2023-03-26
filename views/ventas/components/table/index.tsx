import React from 'react'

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
}
const Table: React.FC<ProductListProps> = ({ filter, setFilter, data, pdata }) => {
	return (
		<div id='printable' className={Styles.container}>
			<TableContainer component={Paper} style={{ backgroundColor: 'rgb(252, 252, 252)' }}>
				<List
					height={272}
					itemSize={68}
					width='100%'
					className={Styles.listContainer}
					itemCount={data.length === 0 ? 4 : data.length + 1}>
					{({ index, style }) => (
						<>
							{index === 0 ? (
								<TableHead style={style} key='header_00' filter={filter} setFilter={setFilter} />
							) : (
								data && <TableBody data={data[index - 1]} style={style} pdata={pdata} />
							)}
						</>
					)}
				</List>
			</TableContainer>
		</div>
	)
}

export default Table
