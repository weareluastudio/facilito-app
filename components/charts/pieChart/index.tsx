import React, { useEffect, useRef } from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart, CategoryScale } from 'chart.js/auto'
import { Box } from '@mui/material'
import { ChartJSOrUndefined } from 'react-chartjs-2/dist/types'

const PieChart = ({ setImage }: any) => {
	const ref = useRef<ChartJSOrUndefined<'pie', number[], string>>(null)

	useEffect(() => {
		if (ref.current) {
			const timeout = setTimeout(() => {
				const canvas = ref.current?.toBase64Image()
				setImage('pie', canvas)
			}, 1500)

			return () => clearTimeout(timeout)
		}
	}, [ref])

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
	// const options = {
	// 	circumference: 2 * Math.PI,
	// 	width: 400,
	// 	height: 400,
	// }

	return (
		<>
			<Box
				sx={{
					width: 400,
					height: 400,
				}}>
				<Pie ref={ref} data={data} />
			</Box>
		</>
	)
}

export default PieChart
