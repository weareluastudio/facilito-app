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

import Info from './components/info'
import StockList from './components/stockList'
import { useFilters, useStockRows } from './hooks'

const Stock: React.FC = () => {
	// STRINGS
	const { $ } = useStrings()

	// FILTRO
	const [filter, setFilter] = useState<string>('naz')

	// RESPUESTAS
	const [stockRows, setStockRows] = useState<StockHistorySelf[]>([])

	// BUSINESS
	const businessCtx = useContext(BusinessContext)

	// TIENDAS
	const formsCtx = useContext(FormsContext)

	// ASIGNAR FILTRO
	const changeFilterEv = (newFilter: string) => changeFilter('stock-filter', newFilter, setFilter)

	// FILTRAR
	useFilters(filter, stockRows, setStockRows)

	// HOOK DE FILTROS STORAGE
	useDefaultFilter('stock-filter', 'naz', setFilter)

	// CARGAR STOCK
	useStockRows(formsCtx.forms, setStockRows, businessCtx.business?.id)

	return (
		<View>
			{/* HEADER */}
			<Header
				customDescription={`${
					businessCtx.business?.products?.length || 0
				} ${$`producto(s) creados`}`}>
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
			<StockList stockRows={stockRows} filter={filter} setFilter={changeFilterEv} />
		</View>
	)
}

export default Stock
