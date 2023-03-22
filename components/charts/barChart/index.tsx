import React from 'react'

import { Bar } from 'react-chartjs-2'
import { Chart, CategoryScale } from 'chart.js/auto'
import { Box } from '@mui/material'

const BarChart = () => {
	Chart.register(CategoryScale)
	const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']
	const data = {
		labels: labels,
		datasets: [
			{
				label: 'Products',
				backgroundColor: 'rgb(203 148 37)',
				borderColor: 'rgb(203 148 37)',
				data: [5, 10, 5, 2, 20, 30, 45],
			},
		],
	}
	return (
		<>
			<Box
				sx={{
					width: 600,
					height: 300,
				}}>
				<Bar data={data} />
			</Box>
		</>
	)
}

export default BarChart
