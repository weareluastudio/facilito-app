import React, { useState } from 'react'

import View from 'components/view'
import Header from 'components/header'
import Info from './components/info'
import ReceiptList from './components/receiptList'

import useDefaultFilter from 'hooks/filters'
import { changeFilter } from 'utils/tools'

const Bills = () => {
	// FILTRO
	const [filter, setFilter] = useState<string>('naz')

	// HOOK DE FILTROS STORAGE
	useDefaultFilter('stock-filter', 'naz', setFilter)

	// ASIGNAR FILTRO
	const changeFilterEv = (newFilter: string) => changeFilter('stock-filter', newFilter, setFilter)

	return (
		<View>
			{/* HEADER */}
			<Header />

			{/* INFO */}
			<Info />

			<ReceiptList filter={filter} setFilter={changeFilterEv} />
		</View>
	)
}

export default Bills
