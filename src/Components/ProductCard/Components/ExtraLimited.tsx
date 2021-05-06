// REACT
import { useTheme } from '@material-ui/core'
import { useBadge, useStrings } from 'Hooks/Context'
import React, { useState } from 'react'
import Styles from '../ProductCard.module.scss'
import Counter from './Counter'

interface ExtraLimitedProps {
	extra: Extra
	showCaseMode?: boolean
	onSelect?: (extra: ExtraOpcional[] | undefined) => unknown
}

// CALCULAR RESTANTES
const computeLeft = (sizes: number[], cant: number) => {
	// VARIABLES DE CONTEO
	const totalSum: number = sizes.reduce((fSize: number, lSize: number) => fSize + lSize, 0)
	const maxSize: number = parseInt(cant.toString(), 10)
	return maxSize - totalSum
}

const ExtraLimited = (props: ExtraLimitedProps) => {
	// STRINGS
	const lang = useStrings()

	// MONEDA
	const badge = useBadge()

	// TEMA
	const theme = useTheme()

	// DIMENSIONES
	const [sizes, setSize] = useState<number[]>([])

	// ENVIAR
	const sendExtra = (newSize: number[] | undefined) => {
		// CREAR ITEMS
		const items: ExtraOpcional[] | undefined = newSize
			? props.extra.options
					.map((extraOpt: ExtraOpcional, exIndex: number) => ({
						name: `${newSize[exIndex]} ${extraOpt.name}`,
						price: extraOpt.price,
					}))
					.filter((_e, exIndex: number) => newSize[exIndex] && newSize[exIndex] > 0)
			: undefined

		// ENVIAR
		if (props.onSelect) props.onSelect(items)
	}

	// VARIABLES DE CONTEO
	const totalSum: number = sizes.reduce((fSize: number, lSize: number) => fSize + lSize, 0)
	const totalPrice: number = props.extra.options
		.map((exOption: ExtraOpcional, optIndex: number) => exOption.price * (sizes[optIndex] || 0))
		.reduce((fPrice, nPrice) => fPrice + nPrice, 0)

	const maxSize: number = parseInt((props.extra.cant || 0).toString(), 10)

	// CAMBIAR CONTADOR
	const handleCounters = (index: number) => (cSize: number) => {
		// ENVIAR
		setSize((sizes: number[]) => {
			// ASIGNAR
			const newSize = [...sizes]
			newSize[index] = cSize

			// CALCULAR SUMA
			const sum = newSize.reduce((fSize: number, lSize: number) => fSize + lSize, 0)

			// ENVIAR
			if (sum > 0) {
				if (props.extra.required) {
					if (computeLeft(newSize, props.extra.cant || 0) === 0) sendExtra(newSize)
					else sendExtra(undefined)
				} else sendExtra(newSize)
			} else sendExtra(undefined)

			// ACTUALIZAR ESTADO
			if (sum <= (maxSize || 0)) return newSize
			else return sizes
		})
	}

	return (
		<div className={Styles.optionsCant}>
			{/* 
			// @ts-ignore */}
			<span style={{ '--primaryColor': theme.palette.primary.main }}>
				{lang.components.products.info.select} {computeLeft(sizes, props.extra.cant || 0)}{' '}
				{totalPrice > 0 ? `+${badge} ${totalPrice} ${props.extra.required && '*'}` : ''}
			</span>
			{props.extra.options.map((exOption: ExtraOpcional, optIndex: number) => (
				<div key={`extra_cant_${optIndex}`}>
					<p>
						{exOption.name}{' '}
						{exOption.price > 0
							? `${badge} ${exOption.price}`
							: `(${lang.components.products.free})`}
					</p>
					<Counter
						showCaseMode={props.showCaseMode}
						max={totalSum === maxSize ? sizes[optIndex] : maxSize || 0}
						onChangeVal={handleCounters(optIndex)}
					/>
				</div>
			))}
		</div>
	)
}

export default ExtraLimited
