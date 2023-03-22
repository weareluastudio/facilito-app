import React from 'react'

// MATERIAL
import TableContainer from '@mui/material/TableContainer'
import Paper from '@mui/material/Paper'

// react-window
import { FixedSizeList as List } from 'react-window'
import TableHead from '../tablehead/table 2/tableheadsecond'

import Styles from './style.module.scss'

interface ProductListProps {
	filter: string
	setFilter: (newFilter: string) => void
}

const Index: React.FC<ProductListProps> = ({ filter, setFilter }) => {
	return (
		<div className={Styles.container}>
			<TableContainer component={Paper} style={{ backgroundColor: 'rgb(252, 252, 252)' }}>
				<List height={272} itemSize={68} width='100%' itemCount={1}>
					{({ style }) => (
						<TableHead style={style} key='header_00' filter={filter} setFilter={setFilter} />
					)}
				</List>
			</TableContainer>
		</div>
	)
}

export default Index
