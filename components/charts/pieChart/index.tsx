import React, { useEffect, useRef } from 'react'
import { Pie } from 'react-chartjs-2'
import { Chart, CategoryScale } from 'chart.js/auto'
import { Box } from '@mui/material'
import { ChartJSOrUndefined } from 'react-chartjs-2/dist/types'

interface PieProps {
	labels: string[]
	output: number[]
	setImage: (type: 'bar' | 'pie' | 'line', src: string) => void
}

const PieChart = ({ setImage, output, labels }: PieProps) => {
	const ref = useRef<ChartJSOrUndefined<'pie', number[], string>>(null)

	useEffect(() => {
		if (ref.current) {
			const timeout = setTimeout(() => {
				const canvas = ref.current?.toBase64Image()
				if (canvas) setImage('pie', canvas)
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

	return (
		<>
			<Box
				sx={{
					width: 400,
					height: 400,
				}}>
				<strong style={{ fontSize: '30px' }}>Resumen de productos</strong>
				<Pie
					ref={ref}
					data={data}
					style={{
						boxShadow: 'rgba(17, 17, 26, 0.05) 0px 1px 0px, rgba(17, 17, 26, 0.1) 0px 0px 8px',
						padding: '20px',
					}}
				/>
			</Box>
		</>
	)
}

export default PieChart
