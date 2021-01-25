// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './BusinessSearch.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'
import useBusiness from 'Hooks/Business'

// COMPONENTES
import Input from 'Components/Inputs/Text'
import SearchItem from './SearchItem'

// ICONS
import Search from '@material-ui/icons/Search'
import Close from '@material-ui/icons/Close'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'

// PROPS
interface SearchProps {
	onSelect: (business: Business) => unknown
	onClear: (reset: null) => unknown
}

const BusinessSearch: React.FC<SearchProps> = ({ onSelect, onClear }: SearchProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADOS
	const [currentBusiness, setCurrentBusiness] = useState<Business | null>(null)
	const [businessSearch, setBusinessSearch] = useState<string>('')
	const [businessList, setBusinessList] = useState<Business[]>([])

	// ACTUALIZAR TÉRMINOS DE BÚSQUEDA
	const saveSearch = (data: InputData) => setBusinessSearch(data.value.toString().reset())

	// USAR LISTA DE EMPRESAS
	useBusiness(setBusinessList)

	// FILTRO
	const businessListFiltered: Business[] = businessList.filter((business: Business) => {
		if (
			businessSearch.length > 0 &&
			(business.name.reset().includes(businessSearch) ||
				business.url.reset().includes(businessSearch))
		)
			return business
		else return undefined
	})

	// REINICIAR BÚSQUEDA
	const resetSearch = () => {
		onClear(null)
		setCurrentBusiness(null)
		setBusinessSearch('')
	}

	// ENVIAR DATOS
	const sendData = (business: Business) => {
		setCurrentBusiness(business)
		onSelect(business)
	}

	return (
		<div className={Styles.container}>
			{currentBusiness === null && (
				<Input
					autoComplete='off'
					required
					icon={<Search />}
					onWrite={saveSearch}
					type={lang.business.yetBrand.inputs[0].type}
					id={lang.business.yetBrand.inputs[0].field}
					placeholder={lang.business.yetBrand.inputs[0].label}
				/>
			)}
			{currentBusiness && (
				<div className={`${Styles.item} ${Styles.current}`}>
					<div>
						<strong>{currentBusiness.name}</strong>
						<span>@{currentBusiness.url}</span>
					</div>
					<IconButton aria-label='delete' color='primary' onClick={resetSearch}>
						<Close />
					</IconButton>
				</div>
			)}
			<div className={Styles.list}>
				{currentBusiness === null &&
					businessListFiltered.map(
						(business: Business, key: number) =>
							key < 3 && <SearchItem business={business} key={key} onSelect={sendData} />
					)}
			</div>
		</div>
	)
}

export default BusinessSearch
