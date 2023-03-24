import React, { useState } from 'react'
import {
	PDFDownloadLink,
	PDFViewer,
	Document,
	Image,
	Note,
	Page,
	StyleSheet,
	Text,
	View,
} from '@react-pdf/renderer'

interface VentasPdfGeneratorProps {
	data: StockHistoryCollection[]
	filename?: string
}

const VentasPdfGenerator = ({ data, filename }: VentasPdfGeneratorProps) => {
	const pdf = (
		<Document>
			<Page wrap>
				<View>
					<Text>Dynamic Items:</Text>
					{data.map((item) => {
						return <Text key={item.date.toLocaleString()}>{item.data.product.name}</Text>
					})}
					<Text>End Dynamic Items</Text>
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
