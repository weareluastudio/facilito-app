// REACT
import React from 'react'

// ESTILOS
import Styles from '../Company.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// COMPONENTES
import BusinessSearch from 'Components/BusinessSearch/BusinessSearch'

// PROPIEDADES
interface SelectBusinessFormProps {
	isNewCompany: boolean
	changeForm: (isNew: boolean) => (ev: React.MouseEvent) => unknown
	selectedBusiness: Business | null
	setSelectedBusiness: React.Dispatch<React.SetStateAction<Business | null>>
}

const SelectBusinessForm = (props: SelectBusinessFormProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<div
			className={Styles.newBrand}
			onClick={props.changeForm(false)}
			style={{
				opacity: !props.isNewCompany ? '1' : '0.4',
			}}>
			<h1>{lang.business.yetBrand.title}</h1>
			<p>{lang.business.yetBrand.info}</p>

			{/* BUSCADOR POR EMPRESAS */}
			<BusinessSearch onSelect={props.setSelectedBusiness} onClear={props.setSelectedBusiness} />

			{/* MENSAJE DE CORREO */}
			{!props.isNewCompany && props.selectedBusiness && lang.business.yetBrand.emailMsg && (
				<p className={Styles.emailMsg}>
					{lang.business.yetBrand.emailMsg[0]} <strong>{lang.business.next}</strong>{' '}
					{lang.business.yetBrand.emailMsg[1]} <strong>{props.selectedBusiness?.name}</strong>{' '}
					{lang.business.yetBrand.emailMsg[2]}
				</p>
			)}
		</div>
	)
}

export default SelectBusinessForm
