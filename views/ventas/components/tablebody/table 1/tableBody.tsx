// import useStrings from 'hooks/lang'
import React from 'react'
import Styles from './style.module.scss'

interface TableBodyProps {
	data: StockHistoryCollection
	style: React.CSSProperties
}

const TableBody = ({ style, data }: TableBodyProps) => {
	console.log(data)
	// STRINGS
	// const { $ } = useStrings()

	return (
		<>
			<div className={Styles.row} style={style} key={data.date.toLocaleString()}>
				<span>
					<i>{data?.data?.product?.name || ''}</i>
				</span>
				<span>
					<i>{data?.data?.product?.sku || ''}</i>
				</span>
				<span>
					<i>{data?.date?.toLocaleString()}</i>
				</span>
				<span>
					<i>{data?.date?.toLocaleString()}</i>
				</span>
			</div>
		</>
	)
}

export default TableBody
