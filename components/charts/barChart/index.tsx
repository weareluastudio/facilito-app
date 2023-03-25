import React, { useEffect, useRef } from 'react'

import { Bar } from 'react-chartjs-2'
import { Chart, CategoryScale } from 'chart.js/auto'
import { Box } from '@mui/material'
import { ChartJSOrUndefined } from 'react-chartjs-2/dist/types'

const BarChart = ({ setImage }: any) => {
	const ref = useRef<ChartJSOrUndefined<'bar', number[], string>>(null)

	Chart.register(CategoryScale)
	const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']
	const data = {
		labels,
		datasets: [
			{
				label: 'Products',
				backgroundColor: 'rgb(203 148 37)',
				borderColor: 'rgb(203 148 37)',
				data: [5, 10, 5, 2, 20, 30, 45],
			},
		],
	}

	useEffect(() => {
		if (ref.current) {
			const timeout = setTimeout(() => {
				const canvas = ref.current?.toBase64Image()
				console.log(canvas)
				// console.clear()
				// console.log('Ref: ', ref)
				// console.log(ref.current.toBase64Image)
				// const canvas = ref.current.canvas.toDataURL()
				// console.log(canvas)
				setImage('bar', canvas)
			}, 250)

			return () => clearTimeout(timeout)
		}
	}, [ref])

	return (
		<>
			<Box
				sx={{
					width: 600,
					height: 300,
				}}>
				<Bar ref={ref} data={data} />
			</Box>
		</>
	)
}

export default BarChart
