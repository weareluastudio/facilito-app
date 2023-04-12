// UTILS
import React from 'react'

// ESTILOS
import Styles from './style.module.scss'

// MATERIAL
import IconButton from '@mui/material/IconButton'

interface T extends StockHistoryCollection {
	price: number
}

// LISTA
export const VentasPreview: React.FC<{
	data: T
	preview?: boolean
}> = ({ data, preview }) => {
	return (
		<ul>
			<li className={Styles.row}>
				{!preview && <IconButton>👨</IconButton>}
				<div className={Styles.details}>
					<strong>Name</strong>
					<p>{data.data.customer.name}</p>
				</div>
			</li>
			<li className={Styles.row}>
				{!preview && <IconButton>📮</IconButton>}
				<div className={Styles.details}>
					<strong>Email</strong>
					<p>{data.data.customer.email}</p>
				</div>
			</li>
			<li className={Styles.row}>
				{!preview && <IconButton>📦</IconButton>}
				<div className={Styles.details}>
					<strong>Product</strong>
					<p>{data.data.product.name}</p>
				</div>
			</li>
			<li className={Styles.row}>
				{!preview && <IconButton>📦</IconButton>}
				<div className={Styles.details}>
					<strong>Inputs</strong>
					<p>{data.data.inputs}</p>
				</div>
			</li>
			<li className={Styles.row}>
				{!preview && <IconButton>📦</IconButton>}
				<div className={Styles.details}>
					<strong>Outputs</strong>
					<p>{data.data.outputs}</p>
				</div>
			</li>
			<li className={Styles.row}>
				{!preview && <IconButton>💰</IconButton>}
				<div className={Styles.details}>
					<strong>Price</strong>
					<p>{data.price}</p>
				</div>
			</li>
		</ul>
	)
}

const showVentas = (data: T): void => {
	window.Alert({
		title: '',
		body: '',
		type: 'alert',
		customElements: <VentasPreview data={data} />,
	})
}

export default showVentas
