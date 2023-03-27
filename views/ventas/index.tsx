import dynamic from 'next/dynamic'
import Header from 'components/header'
import View from 'components/view'
import React, { useContext, useEffect, useState } from 'react'
import Table from './components/table'
import Product from './components/table/Product'
import BarChart from 'components/charts/barChart'
import PieChart from 'components/charts/pieChart'
import { Box } from '@mui/material'
import BusinessContext from 'context/business'
// import { getProduct, getProducts } from 'utils/products'
import { getStockHistory } from 'utils/stockHistory'
import LineChart from 'components/charts/lineChart'
import { getProduct } from 'utils/products'

const PDF = dynamic(() => import('./pdf'), {
	ssr: false,
})

const Venta = () => {
	const [show, setshow] = useState(false)
	const [data, setData] = useState<StockHistoryCollection[]>([])
	const [pdata, setPdata] = useState<Product[]>([])
	const [image, setImage] = useState({
		bar: '',
		pie: '',
		line: '',
	})
	const [barlabels, setBarLables] = useState<string[]>([])
	const [baroutput, setBarOutput] = useState<number[]>([])
	const [pielabels, setPieLables] = useState<string[]>([])
	const [pieoutput, setPieOutput] = useState<number[]>([])
	const [lineoutput] = useState<number[]>([])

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

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		setshow((prev) => !prev)
	}

	const setChartImage = (type: 'bar' | 'pie' | 'line', src: string) => {
		setImage((prev) => ({ ...prev, [type]: src }))
		// console.log(image)
	}

	// BUSINESS
	const businessCtx = useContext(BusinessContext)

	useEffect(() => {
		if (data.length > 0) {
			const temp: any[] = []
			data.map((item) => {
				if (item?.data?.product?.sku)
					getProduct(item?.data?.product?.sku, businessCtx.business?.id)
						.then((d) => {
							temp.push(d)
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
		setBarOutput(d)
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
		console.log(d)

		// setLineOutput(d)
	}, [pdata, data, months])

	useEffect(() => {
		businessCtx.business?.forms?.map((form) => {
			getStockHistory(businessCtx.business?.id, form)
				.then((res) => {
					if (res?.exists) {
						res.data()?.dates?.map((_: any, index: number) => {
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
					<Table
						data={data}
						pdata={pdata}
						filter={''}
						arraydata={data}
						setFilter={() => {
							console.log('')
						}}
					/>
				)}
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
						outline: 'none',
						border: 'none',
						padding: '10px',
						cursor: 'pointer',
						borderRadius: '5px',
						color: 'white',
						fontWeight: 500,
					}}>
					{show ? 'HIDE GRAPH' : 'SHOW GRAPH'}
				</button>
				{show && (
					<Box
						sx={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							flexWrap: 'wrap',
							gap: 7,
						}}>
						<BarChart setImage={setChartImage} labels={barlabels} output={baroutput} />
						<PieChart setImage={setChartImage} labels={pielabels} output={pieoutput} />
						<LineChart setImage={setChartImage} labels={months} output={lineoutput} />
					</Box>
				)}
				{data.length > 0 && image.bar.length > 0 && (
					<PDF
						data={data}
						pdata={pdata}
						images={[
							{ type: 'bar', src: image.bar },
							{ type: 'pie', src: image.pie },
							{ type: 'line', src: image.line },
						]}
					/>
				)}
			</View>
		</div>
	)
}

export default Venta
