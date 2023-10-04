// REACT
import React from 'react'
import { dateToString } from 'utils/tools'

// ESTILOS
import Styles from './style.module.scss'
import { IconButton } from '@mui/material'
import SettingsTwoTone from '@mui/icons-material/SettingsTwoTone'

// PROPS
interface RowProps {
	onOpenBillingModal: () => void
	data: FormAnswerItemContainer
	style?: React.CSSProperties
}

const AnswerRow: React.FC<RowProps> = ({ style, data, onOpenBillingModal }) => {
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
				<IconButton size='small' onClick={onOpenBillingModal}>
					<SettingsTwoTone />
				</IconButton>
			</span>
		</div>
	)
}

export default AnswerRow
