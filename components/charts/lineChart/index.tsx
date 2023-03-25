import Box from '@mui/material/Box'
import React, { useEffect, useRef } from 'react'
import { Line } from 'react-chartjs-2'
import { ChartJSOrUndefined } from 'react-chartjs-2/dist/types'

const data = {
	labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
	datasets: [
		{
			label: 'Sales',
			data: [65, 59, 80, 81, 56, 55, 40],
			backgroundColor: 'rgba(75,192,192,0.4)',
			borderColor: 'rgba(75,192,192,1)',
			fill: false,
		},
	],
}

const LineChart = ({ setImage }: any) => {
	const ref = useRef<ChartJSOrUndefined<'line', number[], string>>(null)

	useEffect(() => {
		if (ref.current) {
			const timeout = setTimeout(() => {
				const canvas = ref.current?.toBase64Image()
				setImage('line', canvas)
			}, 250)

			return () => clearTimeout(timeout)
		}
	}, [ref])
	return (
		<Box
			sx={{
				width: 600,
			}}>
			<Line data={data} ref={ref} />
		</Box>
	)
}

export default LineChart
