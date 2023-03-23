import { PDFDownloadLink } from '@react-pdf/renderer'
import React, { useEffect, useState } from 'react'
import CreatePDF from '../create'

const PDFDownlaod = () => {
	const [isClient, setIsClient] = useState(false)

	useEffect(() => {
		setIsClient(true)
	}, [])

	return (
		<div>
			{isClient && (
				<PDFDownloadLink document={<CreatePDF />} fileName='document.pdf'>
					{({ blob, url, loading, error }) => (loading ? 'Loading document...' : 'Download now!')}
				</PDFDownloadLink>
			)}
		</div>
	)
}

export default PDFDownlaod
