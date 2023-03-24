import React from 'react'
import { pdf } from '@react-pdf/renderer'
import * as FileSaver from 'file-saver'

import CreatePDF from 'components/pdf/create'

const generatePdfDocument = async (pages: React.ReactNode[], filename: string) => {
	console.clear()
	const res = pdf(<CreatePDF pages={pages} />)
	const blob = await res.toBlob()
	console.log(blob)

	// FileSaver.saveAs(blob, filename)
}

export default generatePdfDocument
