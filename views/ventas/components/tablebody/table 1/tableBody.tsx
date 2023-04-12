import React from 'react'
import Styles from './style.module.scss'
import { dateToString } from 'utils/tools'

import { IconButton } from '@mui/material'
import VisibilityTwoTone from '@mui/icons-material/VisibilityTwoTone'

import showVentas from '../showVentas'

interface TableBodyProps {
	data: StockHistoryCollection
	arraydata: StockHistoryCollection[]
	style: React.CSSProperties
	pdata: Product[]
	startDate?: Date
	endDate?: Date
}

const TableBody = ({ data, style, pdata }: TableBodyProps) => {
	// filter data by date range
	const handleMore = () => {
		const d = {
			...data,
			price:
				Number(pdata.filter((p) => p?.sku === data?.data?.product?.sku)[0]?.price || 0) *
				Number(data?.data?.outputs || 0),
		}
		showVentas(d)
	}

	return (
		<>
			<div className={Styles.row} style={style} key={data?.data?.product?.sku}>
				<span>
					<i>{data?.data?.product?.name || ''}</i>
				</span>
				<span>
					<i>
						{Number(pdata.filter((p) => p?.sku === data?.data?.product?.sku)[0]?.price || 0) *
							Number(data?.data?.outputs || 0)}
					</i>
				</span>
				<span>
					<i>{(data?.date && dateToString(data?.date)) || ''}</i>
				</span>
				<span>
					<i>{data?.id || ''}</i>
				</span>
				<span>
					<IconButton onClick={handleMore}>
						<VisibilityTwoTone />
					</IconButton>
				</span>
			</div>
		</>
	)
}

export default TableBody
