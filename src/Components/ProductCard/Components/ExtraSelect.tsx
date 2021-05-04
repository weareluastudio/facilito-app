// REACT
import React, { useState } from 'react'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// MATERIAL
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import Select from '@material-ui/core/Select'
import MenuItem from '@material-ui/core/MenuItem'

interface ExtraSelectProps {
	extra: Extra
	showCaseMode?: boolean
	onSelect?: (extra: ExtraOpcional[]) => unknown
}

const ExtraSelect = ({ extra, onSelect, showCaseMode }: ExtraSelectProps) => {
	// ESTADO
	const [selectedExtra, setSelectedExtra] = useState<number | string>('')

	// BADGE
	const lang = useStrings()
	const badge = useBadge()

	// SELECCIONAR ITEM
	const handleSelect = (
		ev: React.ChangeEvent<{
			name?: string | undefined
			value: unknown
		}>
	) => {
		const index: number = ev.target.value as number
		setSelectedExtra(index)
		onSelect && onSelect([{ name: extra.options[index].name, price: extra.options[index].price }])
	}

	return (
		<FormControl fullWidth required={extra.required}>
			<InputLabel id='extra_self_label'>
				{lang.components.products.select} {extra.title}
			</InputLabel>
			<Select
				fullWidth
				labelId='extra_self_label_select'
				id='extra_self_select'
				disabled={showCaseMode}
				onChange={handleSelect}
				value={selectedExtra}>
				{extra.options.map((exOption: ExtraOpcional, exOptIndex: number) => (
					<MenuItem key={`ex_option_${exOptIndex}`} value={exOptIndex}>
						{exOption.name} {exOption.price > 0 ? `+${badge}${exOption.price}` : ''}
					</MenuItem>
				))}
			</Select>
		</FormControl>
	)
}

export default ExtraSelect
