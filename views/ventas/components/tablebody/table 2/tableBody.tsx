// import useStrings from 'hooks/lang'
import React from 'react'
import Styles from './style.module.scss'
import { dateToString } from 'utils/tools'

interface TableBodyProps {
	data: StockHistoryCollection
	style: React.CSSProperties
}

const TableBody = ({ style, data }: TableBodyProps) => {
	// STRINGS
	// const { $ } = useStrings()

	return (
		<>
			<div className={Styles.row} style={style} key={data?.data?.product?.sku}>
				<span>
					<i>{data?.data?.product?.name || ''}</i>
				</span>
				<span>
					<i>{data?.data?.product?.sku}</i>
				</span>
				<span>
					<i>{(data?.date && dateToString(data?.date)) || ''}</i>
				</span>
				<span>
					<i>{data?.data?.customer?.name || ''}</i>
				</span>
				<span>
					<i>{data?.id || ''}</i>
				</span>
			</div>
		</>
	)
}

export default TableBody
