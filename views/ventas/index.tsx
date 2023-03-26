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

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		setshow((prev) => !prev)
		console.log(!show)
	}

	const setChartImage = (type: 'bar' | 'pie' | 'line', src: string) => {
		console.log(type, src)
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
							console.log(d)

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
						<BarChart setImage={setChartImage} />
						<PieChart setImage={setChartImage} />
						<LineChart setImage={setChartImage} />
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
