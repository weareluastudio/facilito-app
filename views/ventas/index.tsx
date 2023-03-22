import Header from 'components/header'
import View from 'components/view'
import React from 'react'
import Index from './components/table'
import Product from './components/table/Product'
import BarChart from 'components/charts/barChart'
import PieChart from 'components/charts/pieChart'
import { Box } from '@mui/material'

const Venta = () => {
	return (
		<div>
			<View>
				<Header />
				<Index />
				<Product />
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						flexWrap: 'wrap',
						gap: 7,
					}}>
					<BarChart />
					<PieChart />
				</Box>
			</View>
		</div>
	)
}

export default Venta
