import Box from '@mui/material/Box'
import React, { useEffect, useRef } from 'react'
import { Line } from 'react-chartjs-2'
import { ChartJSOrUndefined } from 'react-chartjs-2/dist/types'

interface LineProps {
	labels: string[]
	output: number[]
	setImage: any
}

const LineChart = ({ setImage, labels, output }: LineProps) => {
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
	const data = {
		labels,
		datasets: [
			{
				label: 'Sales',
				data: output,
				backgroundColor: 'rgba(75,192,192,0.4)',
				borderColor: 'rgba(75,192,192,1)',
				fill: false,
			},
		],
	}
	return (
		<Box
			sx={{
				width: 600,
			}}>
			<Line
				data={data}
				ref={ref}
				style={{
					boxShadow: 'rgba(17, 12, 46, 0.15) 0px 48px 100px 0px',
				}}
			/>
		</Box>
	)
}

export default LineChart
