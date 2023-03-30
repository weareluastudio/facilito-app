import React from 'react'
import { PDFDownloadLink, StyleSheet, Document, Page, Text, View, Image } from '@react-pdf/renderer'
import { dateToString } from 'utils/tools'
interface VentasPdfGeneratorProps {
	data: StockHistoryCollection[]
	pdata: Product[]
	filename?: string
	images: {
		type: 'bar' | 'pie' | 'line'
		src: string
	}[]
}
const styles = StyleSheet.create({
	body: {
		padding: '20px',
	},
	table: {
		// display: 'table',
		margin: '20px',
		width: 'auto',
		borderStyle: 'solid',
		borderWidth: 1,
		borderRightWidth: 0,
		borderBottomWidth: 0,
	},
	tableRow: {
		margin: 'auto',
		flexDirection: 'row',
	},
	tableHeader: {
		fontWeight: 600,
		backgroundColor: 'rgb(0, 0, 0, 0.5)',
		fontSize: '15px',
		textAlign: 'center',
	},
	tableCol: {
		width: '25%',
		borderStyle: 'solid',
		borderWidth: 1,
		borderLeftWidth: 0,
		borderTopWidth: 0,
	},
	tableColsecond: {
		width: '20%',
		borderStyle: 'solid',
		borderWidth: 1,
		borderLeftWidth: 0,
		borderTopWidth: 0,
	},
	tableCell: {
		margin: 'auto',
		marginTop: 5,
		fontSize: 10,
	},
	head: {
		textAlign: 'center',
		marginBottom: '12px',
	},
	Charts: {
		display: 'flex',
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: '20px',
		alignItems: 'center',
		justifyContent: 'center',
	},
	barChart: {
		paddingTop: '20px',
		width: '100%',
	},
	pieChart: {
		height: '220px',
		width: '220px',
	},
	lineChart: {
		width: '300px',
		// height: '300px',
	},
})

const VentasPdfGenerator = ({ data, filename, images, pdata }: VentasPdfGeneratorProps) => {
	// console.log(images)

	const pdf = (
		<Document>
			<Page style={styles.body}>
				<View>
					<Text style={styles.head}>Reporte de Ventas</Text>
				</View>
				<View style={styles.table}>
					<View style={styles.tableRow}>
						<View style={styles.tableCol}>
							<Text style={styles.tableHeader}>Product</Text>
						</View>
						<View style={styles.tableCol}>
							<Text style={styles.tableHeader}>Price Summary</Text>
						</View>
						<View style={styles.tableCol}>
							<Text style={styles.tableHeader}>Date</Text>
						</View>
						<View style={styles.tableCol}>
							<Text style={styles.tableHeader}>Store</Text>
						</View>
					</View>
					{data.map((item, index) => {
						return (
							<View key={index} style={styles.tableRow}>
								<View style={styles.tableCol}>
									<Text style={styles.tableCell}>{item?.data?.product?.name}</Text>
								</View>
								<View style={styles.tableCol}>
									<Text style={styles.tableCell}>
										{Number(
											pdata?.filter((items) => items?.sku === item?.data?.product?.sku)[0]?.price ||
												0
										) * Number(item?.data?.outputs || 0)}
									</Text>
								</View>
								<View style={styles.tableCol}>
									<Text style={styles.tableCell}>{item?.date && dateToString(item?.date)}</Text>
								</View>
								<View style={styles.tableCol}>
									<Text style={styles.tableCell}>{item?.id}</Text>
								</View>
							</View>
						)
					})}
				</View>
				<View style={styles.table}>
					<View style={styles.tableRow}>
						<View style={styles.tableColsecond}>
							<Text style={styles.tableHeader}>Product</Text>
						</View>
						<View style={styles.tableColsecond}>
							<Text style={styles.tableHeader}>Price Summary</Text>
						</View>
						<View style={styles.tableColsecond}>
							<Text style={styles.tableHeader}>Date</Text>
						</View>
						<View style={styles.tableColsecond}>
							<Text style={styles.tableHeader}>Customer</Text>
						</View>
						<View style={styles.tableColsecond}>
							<Text style={styles.tableHeader}>Store</Text>
						</View>
					</View>
					{data.map((item, index) => {
						return (
							<View key={index} style={styles.tableRow}>
								<View style={styles.tableColsecond}>
									<Text style={styles.tableCell}>{item?.data?.product?.name}</Text>
								</View>
								<View style={styles.tableColsecond}>
									<Text style={styles.tableCell}>
										{Number(
											pdata?.filter((items) => items?.sku === item?.data?.product?.sku)[0]?.price ||
												0
										) * Number(item?.data?.outputs || 0)}
									</Text>
								</View>
								<View style={styles.tableColsecond}>
									<Text style={styles.tableCell}>{item?.date && dateToString(item?.date)}</Text>
								</View>
								<View style={styles.tableColsecond}>
									<Text style={styles.tableCell}>{item?.data.customer.name}</Text>
								</View>
								<View style={styles.tableColsecond}>
									<Text style={styles.tableCell}>{item?.id}</Text>
								</View>
							</View>
						)
					})}
				</View>
			</Page>
			<Page style={styles.body}>
				<View>
					<Text style={styles.head}>Charts de Ventas</Text>
				</View>
				<View style={styles.Charts}>
					{images.map((image, index) => {
						return (
							<View
								key={index}
								style={
									image.type === 'line'
										? styles.lineChart
										: image.type === 'bar'
										? styles.barChart
										: styles.pieChart
								}>
								<Image source={image.src} cache />
							</View>
						)
					})}
				</View>
			</Page>
		</Document>
	)

	return (
		<div>
			<PDFDownloadLink
				style={{
					maxWidth: '200px',
					border: 'none',
					backgroundColor: 'rgb(0, 0, 0, 0.5)',
					color: 'white',
					padding: '10px',
					borderRadius: '5px',
				}}
				document={pdf}
				fileName={filename || new Date().getTime() + '.pdf'}>
				{() => {
					return 'Download Report'
				}}
			</PDFDownloadLink>
		</div>
	)
}

export default VentasPdfGenerator
