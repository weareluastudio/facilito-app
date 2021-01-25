// REACT
import React from 'react'

// ESTILOS
import Styles from './BusinessSearch.module.scss'

// PROPIEDADES
interface ItemProps {
	business: Business
	onSelect: (business: Business) => unknown
}

const SearchItem: React.FC<ItemProps> = ({ business, onSelect }: ItemProps) => {
	// ENVIAR EMPRESA
	const sendBusiness = () => onSelect(business)

	return (
		<div className={Styles.item} onClick={sendBusiness}>
			<p>
				<strong>{business.name}</strong>
			</p>
			<span>@{business.url}</span>
		</div>
	)
}

export default SearchItem
