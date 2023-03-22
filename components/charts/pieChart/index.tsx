import React from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart, CategoryScale } from 'chart.js/auto'
import { Box } from '@mui/material'

const PieChart = () => {
	Chart.register(CategoryScale)
	const data = {
		labels: ['Product', 'Output', 'Price'],
		datasets: [
			{
				fill: true,
				backgroundColor: ['green', 'orange', 'red'],
				data: [20, 30, 50],
			},
		],
	}
	return (
		<>
			<Box
				sx={{
					width: 500,
					height: 600,
				}}>
				<Pie data={data} />
			</Box>
		</>
	)
}

export default PieChart
