import React, { useEffect, useState } from 'react'
import { NextPage } from 'next'
import { PDFDownloadLink } from '@react-pdf/renderer'

import CreatePDF from '../create'

interface Props {
	pages: React.ReactNode[]
	name: string
}

const PDFDownlaod: NextPage<Props> = ({ pages, name }) => {
	const [pdf, setPdf] = useState<React.ReactElement | null>(null)

	useEffect(() => {
		if (pages) setPdf(<CreatePDF pages={pages} />)
	}, [pages])

	return (
		<div>
			{pdf && (
				<PDFDownloadLink document={pdf} fileName={name}>
					{({ loading, error }) => {
						console.clear()
						console.log(error)
						return error ? error.message : loading ? 'Loading document...' : 'Download now!'
					}}
				</PDFDownloadLink>
			)}
		</div>
	)
}

export default PDFDownlaod
