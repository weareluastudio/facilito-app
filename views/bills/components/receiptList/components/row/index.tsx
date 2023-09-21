// REACT
import React from 'react'
import { dateToString } from 'utils/tools'

// ESTILOS
import Styles from './style.module.scss'

// PROPS
interface RowProps {
	data: FormAnswerItemContainer
	style?: React.CSSProperties
}

const AnswerRow: React.FC<RowProps> = ({ style, data }) => {
	console.log(data)
	return (
		<div className={Styles.row} style={style}>
			<span style={{ minWidth: 170 }}>
				<i>{data?.store?.answer}</i>
			</span>
			<span>
				<i>{data?.['personal_name_0']?.answer}</i>
			</span>
			<span>
				<i>{data?.['date']?.answer && dateToString(data?.['date']?.answer as unknown as Date)}</i>
			</span>
			<span>
				<i>{data?.['payMethod']?.answer}</i>
			</span>
			<span>
				<i>{data?.['total']?.answer}</i>
			</span>
			<span>
				<i>Generado</i>
			</span>
		</div>
	)
}

export default AnswerRow
