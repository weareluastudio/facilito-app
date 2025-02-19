// MATERIAL
import ColorButton from 'components/button'
import Header from 'components/header'
import View from 'components/view'
// CONTEXTO
import BusinessContext from 'context/business'
import FormsContext from 'context/forms'
import useDefaultFilter from 'hooks/filters'
// STRINGS
import useStrings from 'hooks/lang'
// REACT
import React, { useContext, useState } from 'react'
import { changeFilter } from 'utils/tools'

// ICONS
import FileDownloadTwoToneIcon from '@mui/icons-material/FileDownloadTwoTone'

import CustomersList from './components/customersList'
import Info from './components/info'
// HOOKS
import { useCustomers, useFilters } from './hooks'

const Customers: React.FC = () => {
	// STRINGS
	const { $ } = useStrings()

	// BUSINESS
	const businessCtx = useContext(BusinessContext)

	// TIENDAS
	const formsCtx = useContext(FormsContext)

	// RESPUESTAS
	const [customers, setCustomers] = useState<CustomerSelf[]>([])

	// FILTROS
	const [filter, setFilter] = useState<string>('iza')

	// ASIGNAR FILTRO
	const changeFilterEv = (newFilter: string) =>
		changeFilter('customers-filter', newFilter, setFilter)

	// FILTRAR
	useFilters(filter, customers, setCustomers)

	// FILTRO INICIAL
	useDefaultFilter('customers-filter', 'iza', setFilter)

	// CARGAR CLIENTES
	useCustomers(formsCtx.forms, setCustomers, businessCtx.business?.id)

	return (
		<View>
			{/* HEADER */}
			<Header
				customDescription={`${
					businessCtx.business?.products?.length || 0
				} ${$`clientes(s) registrados`}`}>
				<ColorButton
					color='primary'
					variant='contained'
					startIcon={<FileDownloadTwoToneIcon />}
					$style={{
						background: 'var(--primary)',
						color: '#fff',
					}}>{$`Descargar datos`}</ColorButton>
			</Header>

			{/* INFO */}
			<Info />

			{/* LISTA DE INVENTARIO */}
			<CustomersList filter={filter} customers={customers} setFilter={changeFilterEv} />
		</View>
	)
}

export default Customers
