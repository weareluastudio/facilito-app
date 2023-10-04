import React, { useContext, useEffect, useState } from 'react'

import View from 'components/view'
import Header from 'components/header'
import Info from './components/info'
import ReceiptList from './components/receiptList'

import useDefaultFilter from 'hooks/filters'
import { changeFilter, parseDate } from 'utils/tools'
import { getAllAnswers } from 'utils/answers'
import BusinessContext from 'context/business'

const Bills = () => {
	// FILTRO
	const [filter, setFilter] = useState<string>('naz')
	const [answers, setAnswers] = useState<Record<string, FormAnswer>>({})

	// COMPANY
	const businessCtx = useContext(BusinessContext)
	const business = businessCtx.business
	const businessId = business?.id

	// HOOK DE FILTROS STORAGE
	useDefaultFilter('stock-filter', 'naz', setFilter)

	// ASIGNAR FILTRO
	const changeFilterEv = (newFilter: string) => changeFilter('stock-filter', newFilter, setFilter)

	useEffect(() => {
		if (businessId) getAllAnswers(businessId).then((res) => setAnswers(res))
	}, [businessId])

	const flatted = Object.entries(answers)
		.map(([key, value]) =>
			value.data.map((item, index) => ({
				...item,
				id: { answer: index + 1 },
				date: { answer: value.dates[index] },
				store: { answer: key },
			}))
		)
		.flat()
		.sort(
			(a, b) =>
				(parseDate(b?.['date']?.answer)?.getTime() ?? 0) -
				(parseDate(a?.['date']?.answer)?.getTime() ?? 0)
		) as unknown as FormAnswerItemContainer[]

	return (
		<View>
			{/* HEADER */}
			<Header />

			{/* INFO */}
			<Info />

			<ReceiptList answers={flatted} filter={filter} setFilter={changeFilterEv} />
		</View>
	)
}

export default Bills
