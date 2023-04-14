import BarChart from 'components/charts/barChart'
import BusinessContext from 'context/business'
import Header from 'components/header'
import LineChart from 'components/charts/lineChart'
import PieChart from 'components/charts/pieChart'
import View from 'components/view'
import dynamic from 'next/dynamic'
import React, { useContext, useEffect, useState } from 'react'
import { Box, Typography } from '@mui/material'
import { getProduct } from 'utils/products'
import { getStockHistory } from 'utils/stockHistory'

import Product from './components/table/Product'
import Table from './components/table'

const PDF = dynamic(() => import('./pdf'), {
	ssr: false,
})

const months = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December',
]

const Venta = () => {
	const [show, setshow] = useState(false)
	const [data, setData] = useState<StockHistoryCollection[]>([])
	const [pdata, setPdata] = useState<Product[]>([])
	const [image, setImage] = useState({
		bar: '',
		pie: '',
		line: '',
	})
	const [barLabels, setBarLables] = useState<string[]>([])
	const [barOutput, setbarOutput] = useState<number[]>([])
	const [pieLabels, setPieLables] = useState<string[]>([])
	const [pieoutput, setPieOutput] = useState<number[]>([])
	const [lineoutput, setLineOutput] = useState<number[]>([])

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		setshow((prev) => !prev)
	}

	const handleEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
	}

	const setChartImage = (type: 'bar' | 'pie' | 'line', src: string) => {
		setImage((prev) => ({ ...prev, [type]: src }))
	}

	// BUSINESS
	const businessCtx = useContext(BusinessContext)

	useEffect(() => {
		if (data.length > 0) {
			const temp: Product[] = []
			data.map((item) => {
				if (item?.data?.product?.sku)
					getProduct(item?.data?.product?.sku, businessCtx.business?.id)
						.then((d) => {
							if (d) temp.push(d)
							setPdata(temp)
						})
						.catch((err) => console.log(err))

				return 0
			})
		}
	}, [businessCtx.business?.id, data])

	useEffect(() => {
		const temp = data?.map((item) => {
			return item?.data?.product?.name
		})
		setBarLables(temp)

		const d = data?.map((item) => {
			return item.data?.outputs
		})
		setbarOutput(d)
	}, [data])

	useEffect(() => {
		const temp = data?.map((item) => {
			return item?.data?.product?.name
		})
		setPieLables(temp)

		const d = data?.map((item) => {
			return (
				Number(pdata.filter((p) => p?.sku === item?.data?.product?.sku)[0]?.price || 0) *
				Number(item?.data?.outputs || 0)
			)
		})
		console.log(data)

		setPieOutput(d)
	}, [data, pdata])

	useEffect(() => {
		console.clear()
		const d = data?.map((item) => {
			return {
				month: months[item.date.toDate().getMonth()],
				year: item.date.toDate().getFullYear(),
				data:
					Number(pdata.filter((p) => p?.sku === item?.data?.product?.sku)[0]?.price || 0) *
					Number(item?.data?.outputs || 0),
			}
		})

		const t: number[] = []
		months.map((m) => {
			const temp = []
			temp.push(...d.filter((item) => item.month === m && item.year === new Date().getFullYear()))
			console.log(m, ' : ', temp)

			let res = 0
			temp.map((p) => {
				res += Number(p?.data || 0)
				return 0
			})

			t.push(res)
			return 0
		})

		setLineOutput(t)
	}, [data, pdata])

	useEffect(() => {
		businessCtx.business?.forms?.map((form) => {
			getStockHistory(businessCtx.business?.id, form)
				.then((res) => {
					if (res?.exists) {
						res.data()?.dates?.map((_: unknown, index: number) => {
							const d = {
								id: res.id,
								date: res.data()?.dates[index],
								data: res.data()?.data[index],
							}

							setData((prev) => [...prev, d])
							return d
						})
					}
				})
				.catch((err) => {
					console.log(err)
				})
			return 0
		})
	}, [businessCtx.business])

	return (
		<div>
			<View>
				<Header />
				{data.length > 0 && (
					<>
						<Typography
							variant='h5'
							fontWeight='bold'
							style={{ textAlign: 'left', opacity: '0.7' }}>
							Resumen de productos vendidos
						</Typography>
						<Table
							data={data}
							productData={pdata}
							filter={''}
							arraydata={data}
							setFilter={() => {
								console.log('')
							}}
						/>
					</>
				)}

				<Typography variant='h5' fontWeight='bold' style={{ textAlign: 'left', opacity: '0.7' }}>
					Ventas por cliente
				</Typography>
				<Product
					data={data}
					pdata={pdata}
					filter={''}
					setFilter={() => {
						console.log('')
					}}
				/>
				<button
					onClick={handleClick}
					style={{
						backgroundColor: '#CB9425',
						maxWidth: '200px',
						outline: 'none',
						border: 'none',
						padding: '10px',
						cursor: 'pointer',
						borderRadius: '10px',
						color: 'white',
						fontWeight: 500,
					}}>
					{show ? 'HIDE GRAPH' : 'SHOW GRAPH'}
				</button>
				<Box
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: '20px',
					}}>
					{data.length > 0 && image.bar.length > 0 && (
						<>
							<PDF
								data={data}
								pdata={pdata}
								images={[
									{ type: 'bar', src: image.bar },
									{ type: 'pie', src: image.pie },
									{ type: 'line', src: image.line },
								]}
							/>

							<button
								onClick={handleEmail}
								style={{
									backgroundColor: '#CB9425',
									maxWidth: '200px',
									outline: 'none',
									border: 'none',
									padding: '10px',
									cursor: 'pointer',
									borderRadius: '10px',
									color: 'white',
									fontWeight: 500,
								}}>
								Send Email
							</button>
						</>
					)}
				</Box>
				{show && (
					<Box
						sx={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							flexWrap: 'wrap',
							gap: 7,
						}}>
						<BarChart setImage={setChartImage} labels={barLabels} output={barOutput} />
						<PieChart setImage={setChartImage} labels={pieLabels} output={pieoutput} />
						<LineChart setImage={setChartImage} labels={months} output={lineoutput} />
					</Box>
				)}
			</View>
		</div>
	)
}

export default Venta
