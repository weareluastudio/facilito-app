import Header from 'components/header'
import View from 'components/view'
import React, { useContext, useEffect, useState } from 'react'
import Table from './components/table'
import Product from './components/table/Product'
import BarChart from 'components/charts/barChart'
import PieChart from 'components/charts/pieChart'
import { Box, Button } from '@mui/material'
import BusinessContext from 'context/business'
// import { getProduct, getProducts } from 'utils/products'
import { getStockHistory } from 'utils/stockHistory'
// import { getProducts } from 'utils/products'
import generatePdfDocument from 'utils/generate-pdf'

const Venta = () => {
	const [show, setshow] = useState(false)
	const [data, setData] = useState<StockHistoryCollection[]>([])

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		setshow((prev) => !prev)
		console.log(!show)
	}

	// BUSINESS
	const businessCtx = useContext(BusinessContext)

	const pages = [
		<Table
			key={0}
			data={data}
			filter={''}
			setFilter={() => {
				console.log('')
			}}
		/>,
	]

	useEffect(() => {
		console.log(data)
	}, [data])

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
						filter={''}
						setFilter={() => {
							console.log('')
						}}
					/>
				)}
				<Product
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
						<BarChart />
						<PieChart />
					</Box>
				)}
				<Button
					onClick={() => {
						generatePdfDocument(pages, 'document.pdf')
					}}>
					Generate PDF
				</Button>
			</View>
		</div>
	)
}

export default Venta

// Business
// {
//     "category": "Restaurante",
//     "name": "Johns",
//     "lang": "es",
//     "permissions": {
//         "print": true,
//         "calendar": true,
//         "products": false,
//         "payments": true,
//         "forms": true,
//         "tracking": true,
//         "templates": true
//     },
//     "products": [
//         "I1",
//         "H2",
//         "R4",
//         "E1",
//         "E2",
//         "R3",
//         "H3",
//         "R5",
//         "I3",
//         "F1",
//         "A2",
//         "P1",
//         "P2",
//         "P3",
//         "R1",
//         "A3",
//         "I2",
//         "H1",
//         "R2",
//         "F3",
//         "A1",
//         "B1"
//     ],
//     "theme": {
//         "deg": "042",
//         "secondary": "#95a05c",
//         "muted": "#77463d",
//         "primary": "#cb951c"
//     },
//     "phone": "+50232059392",
//     "background": "",
//     "forms": [
//         "Fumigacion",
//         "Menu",
//         "mi_tienda",
//         "prueba",
//         "demo",
//         "",
//         "my_shop"
//     ],
//     "paymentAccounts": [],
//     "description": "Tu Restaurante Favorito ",
//     "id": "johnsgt",
//     "backgroundImage": "https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/johnsgt%2Fgallery%2Fpicture_0?alt=media&token=ed2c523b-a524-4476-bf88-5f1f64bcfbc8",
//     "url": "johnsgt",
//     "bankAccounts": [],
//     "badge": "GTQ",
//     "gallery": [
//         "https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/johnsgt%2Fgallery%2Fpicture_0?alt=media&token=ed2c523b-a524-4476-bf88-5f1f64bcfbc8"
//     ],
//     "tokens": [],
//     "users": [
//         "feedback@appfacilito.com"
//     ],
//     "subscription": {
//         "startDate": "2021-08-26",
//         "duration": 0,
//         "plan": "Plan Pro",
//         "price": "50"
//     },
//     "picture": "https://firebasestorage.googleapis.com/v0/b/facilito-app.appspot.com/o/johnsgt%2Fpictures%2FDB8DC605-C462-4E0B-971A-8ACCC807B817.png?alt=media&token=93549afc-e97a-43a9-bbd1-dd2db0fb8b62",
//     "categories": [
//         "Alitas",
//         "Pizza",
//         "Hamburguesa",
//         "Ensalda",
//         "Cremas",
//         "Relojes"
//     ]
// }
