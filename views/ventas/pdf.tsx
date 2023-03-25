import React from 'react'
import { PDFDownloadLink, StyleSheet, Document, Page, Text, View, Image } from '@react-pdf/renderer'
import { dateToString } from 'utils/tools'
import html2canvas from 'html2canvas'
interface VentasPdfGeneratorProps {
	data: StockHistoryCollection[]
	filename?: string
	images: {
		type: 'bar' | 'pie'
		src: string
	}[]
}
const styles = StyleSheet.create({
	body: {
		padding: '20px',
	},
	table: {
		// display: 'table',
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
	tableCell: {
		margin: 'auto',
		marginTop: 5,
		fontSize: 10,
	},
	head: {
		textAlign: 'center',
		marginBottom: '12px',
	},
	barChart: {
		marginTop: '12px',
	},
})

const VentasPdfGenerator = ({ data, filename, images }: VentasPdfGeneratorProps) => {
	console.log(images)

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
									<Text style={styles.tableCell}>{item?.data?.product?.sku}</Text>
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
				<View>
					{images.map((image, index) => {
						// if (image.src.length > 0)
						return (
							<View key={index}>
								<Image src={image.src} cache />
							</View>
						)
						// else {
						// 	return null
						// }
					})}
				</View>
			</Page>
		</Document>
	)

	return (
		<div>
			<PDFDownloadLink
				style={{
					width: '100%',
					backgroundColor: 'rgb(0, 0, 0, 0.5)',
					color: 'white',
					padding: '10px',
					borderRadius: '5px',
				}}
				document={pdf}
				fileName={filename || new Date().getTime() + '.pdf'}>
				{({ error }) => {
					if (error) {
						console.log(error)
						return 'Sorry! an error occured'
					}

					return 'Download Report'
				}}
			</PDFDownloadLink>
		</div>
	)
}

export default VentasPdfGenerator
