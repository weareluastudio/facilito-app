import useStrings from 'hooks/lang'
import React from 'react'
import Styles from './style.module.scss'

const TableBody = (style: React.CSSProperties) => {
	// STRINGS
	const { $ } = useStrings()

	return (
		<>
			<div className={Styles.tableHeader} style={style}>
				<strong>
					{/* <LocalGroceryStoreTwoToneIcon /> */}
					{$`Producto`}
				</strong>
				<strong>
					{/* <LocalOfferTwoToneIcon /> */}
					{$`
Resumen de Precio`}
				</strong>
				<strong>
					{/* <EventTwoToneIcon /> */}
					{$`Fecha`}
				</strong>
				<strong>{$`Almacenar`}</strong>
			</div>
		</>
	)
}

export default TableBody
