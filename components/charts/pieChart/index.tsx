import React, { useEffect, useRef } from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart, CategoryScale } from 'chart.js/auto'
import { Box } from '@mui/material'
import { ChartJSOrUndefined } from 'react-chartjs-2/dist/types'

interface PieProps {
	labels: string[]
	output: number[]
	setImage: any
}

const PieChart = ({ setImage, output, labels }: PieProps) => {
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
		labels,
		datasets: [
			{
				fill: true,
				backgroundColor: ['green', 'orange', 'red'],
				data: output,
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
