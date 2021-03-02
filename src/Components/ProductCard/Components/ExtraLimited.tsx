// REACT
import { useBadge, useStrings } from 'Hooks/Context'
import React, { useState } from 'react'
import Styles from '../ProductCard.module.scss'
import Counter from './Counter'

interface ExtraLimitedProps {
	extra: Extra
	onSelect?: (extra: ExtraItem[]) => unknown
}
const ExtraLimited = (props: ExtraLimitedProps) => {
	// STRINGS
	const lang = useStrings()

	// MONEDA
	const badge = useBadge()

	// DIMENSIONES
	const [sizes, setSize] = useState<number[]>([])

	const maxSize = parseInt((props.extra.cant || 0).toString(), 10)
	const handleCounters = (index: number) => (cSize: number) => {
		// ASIGNAR
		const newSize = [...sizes]
		newSize[index] = cSize

		// CALCULAR SUMA
		const sum = newSize.reduce((fSize: number, lSize: number) => fSize + lSize, 0)

		// ENVIAR
		props.onSelect &&
			props.onSelect(
				props.extra.options
					.map((extraOpt: ExtraOpcional, exIndex: number) => ({
						title: `${newSize[exIndex]} ${extraOpt.name}`,
						price: extraOpt.price,
					}))
					.filter((_e, exIndex: number) => newSize[exIndex] && newSize[exIndex] > 0)
			)

		// AGREGAR MÁXIMO
		if (sum <= (maxSize || 0)) setSize(newSize)
	}

	const totalSum: number = sizes.reduce((fSize: number, lSize: number) => fSize + lSize, 0)
	const totalPrice: number = props.extra.options
		.map((exOption: ExtraOpcional, optIndex: number) => exOption.price * (sizes[optIndex] || 0))
		.reduce((fPrice, nPrice) => fPrice + nPrice, 0)

	return (
		<div className={Styles.optionsCant}>
			<span>
				{lang.components.products.info.select} {maxSize - totalSum} +{badge}
				{totalPrice}
			</span>
			{props.extra.options.map((exOption: ExtraOpcional, optIndex: number) => (
				<div key={`extra_cant_${optIndex}`}>
					<p>
						{exOption.name} ({badge}
						{exOption.price})
					</p>
					<Counter
						max={totalSum === maxSize ? sizes[optIndex] : maxSize || 0}
						onChangeVal={handleCounters(optIndex)}
					/>
				</div>
			))}
		</div>
	)
}

export default ExtraLimited
