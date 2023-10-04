import BusinessContext from 'context/business'
import React, { useCallback, useContext, useState } from 'react'
// REACT WINDOW
import { FixedSizeList as List } from 'react-window'
import { BillingForm, getBillingData } from 'utils/billing'

import Dialog from '@mui/material/Dialog'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import TableContainer from '@mui/material/TableContainer'

import AnswerRow from './components/row'
import TableHeader from './components/tableHead'
// ESTILOS
import Styles from './style.module.scss'
import DialogTitle from '@mui/material/DialogTitle'
import IconButton from '@mui/material/IconButton'
import { AllOutTwoTone, DownloadTwoTone } from '@mui/icons-material'
import DialogContent from '@mui/material/DialogContent'
import Button from '@mui/material/Button'
import { Stack } from '@mui/material'

interface ReceiptListProps {
	filter: string
	answers: FormAnswer['data']
	setFilter: (newFilter: string) => void
}

const ReceiptList: React.FC<ReceiptListProps> = ({ filter, setFilter, answers }) => {
	const { business } = useContext(BusinessContext)

	const [openBillingModal, setOpenBillingModal] = useState<boolean>(false)
	const [currentBilling, setCurrentBilling] = useState<BillingForm | undefined>()

	const handleBillingModal = (open: boolean) => () => setOpenBillingModal(open)
	const openCurrentBilling = (id: number) => () => {
		setOpenBillingModal(true)

		if (business) {
			const currentForm = answers[id]
			const answerId = Number(currentForm?.id?.answer)
			const form = currentForm?.store?.answer

			if (form)
				getBillingData(business.id, form).then((billingData) => {
					if (billingData?.data?.[answerId]) setCurrentBilling(billingData?.data?.[answerId])
				})
		}
	}

	const row = useCallback(
		({ index, style }: { index: number; style: React.CSSProperties }) => {
			const newIndex: number = index - 1
			const answer = answers[newIndex]

			return newIndex === -1 ? (
				<TableHeader key='header_00' style={style} filter={filter} setFilter={setFilter} />
			) : answer ? (
				<AnswerRow
					data={answer}
					key={newIndex}
					style={style}
					onOpenBillingModal={openCurrentBilling(newIndex)}
				/>
			) : (
				<div className={Styles.stockSkeleton}>
					<Skeleton />
					<Skeleton />
					<Skeleton />
					<Skeleton />
					<Skeleton />
					<Skeleton />
				</div>
			)
		},
		[filter, setFilter]
	)

	const goToPDF = () => {
		console.log(currentBilling)
		if (currentBilling?.storageURL) window.open(currentBilling.storageURL)
	}

	return (
		<>
			<div className={Styles.container}>
				<TableContainer component={Paper} style={{ backgroundColor: 'rgb(252, 252, 252)' }}>
					<List
						height={272}
						itemSize={68}
						width='100%'
						className={Styles.listContainer}
						itemCount={answers.length}>
						{row}
					</List>
				</TableContainer>
			</div>

			<Dialog open={openBillingModal} onClose={handleBillingModal(false)}>
				<DialogTitle>Estado de factura electronica</DialogTitle>
				<DialogContent>
					<p>
						Estado: {currentBilling?.status === 'cert' ? 'Certificado' : currentBilling?.status}
					</p>

					<Stack sx={{ mt: 2 }}>
						<Button onClick={goToPDF} endIcon={<DownloadTwoTone />}>
							Descargar PDF
						</Button>

						<Button onClick={goToPDF} endIcon={<AllOutTwoTone />}>
							Anular
						</Button>
					</Stack>
				</DialogContent>
			</Dialog>
		</>
	)
}

export default ReceiptList
