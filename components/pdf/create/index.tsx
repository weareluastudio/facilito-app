import React from 'react'
import { Page, View, Document, StyleSheet } from '@react-pdf/renderer'
import { NextPage } from 'next'

const styles = StyleSheet.create({
	page: {
		flexDirection: 'row',
		backgroundColor: '#E4E4E4',
	},
	section: {
		margin: 10,
		padding: 10,
		flexGrow: 1,
	},
})

interface Props {
	pages?: React.ReactNode[]
}

const CreatePDF: NextPage<Props> = ({ pages }) => {
	return (
		<Document>
			<Page size='A4' style={styles.page}>
				<View
					render={() => {
						return (
							pages &&
							pages.map((page, index) => {
								return (
									<View wrap key={index} style={styles.section}>
										{page}
									</View>
								)
							})
						)
					}}
				/>
			</Page>
		</Document>
	)
}

export default CreatePDF
