import React, { useEffect, useRef } from 'react'

import { Bar } from 'react-chartjs-2'
import { Chart, CategoryScale } from 'chart.js/auto'
import { Box } from '@mui/material'
import { ChartJSOrUndefined } from 'react-chartjs-2/dist/types'

interface BarProp {
	labels: string[]
	output: number[]
	setImage: (type: 'bar' | 'pie' | 'line', src: string) => void
}
const BarChart = ({ setImage, labels, output }: BarProp) => {
	const ref = useRef<ChartJSOrUndefined<'bar', number[], string>>(null)

	Chart.register(CategoryScale)
	const data = {
		labels,
		datasets: [
			{
				label: 'Products',
				backgroundColor: 'rgb(203 148 37)',
				borderColor: 'rgb(203 148 37)',
				data: output,
			},
		],
	}

	useEffect(() => {
		if (ref.current) {
			const timeout = setTimeout(() => {
				const canvas = ref.current?.toBase64Image()
				if (canvas) setImage('bar', canvas)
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
				<strong style={{ fontSize: '30px' }}>Productos más vendidos</strong>
				<Bar
					ref={ref}
					data={data}
					style={{
						borderRadius: '8px',
						boxShadow: 'rgba(17, 17, 26, 0.05) 0px 1px 0px, rgba(17, 17, 26, 0.1) 0px 0px 8px',
						padding: '20px',
					}}
				/>
			</Box>
		</>
	)
}

export default BarChart
