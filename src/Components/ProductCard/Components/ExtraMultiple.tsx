// REACT
import React, { useState } from 'react'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormControl from '@material-ui/core/FormControl'
import FormGroup from '@material-ui/core/FormGroup'
import Checkbox from '@material-ui/core/Checkbox'
import FormLabel from '@material-ui/core/FormLabel'

interface ExtraMultipleProps {
	extra: Extra
	onSelect?: (extra: ExtraItem[]) => unknown
}

const ExtraMultiple = ({ extra, onSelect }: ExtraMultipleProps) => {
	// ESTADO
	const [checks, setChecks] = useState<boolean[]>(Array(extra.options.length).fill(false))

	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

	// LIMITE
	const selectedChecks = checks.filter((check: boolean) => check === true).length

	// ACTUALIZAR CHECKS
	const handleChecks = (index: number) => (_ev: React.ChangeEvent<{}>, checked: boolean) => {
		setChecks((checks: boolean[]) => {
			const currentChecks = [...checks]
			currentChecks[index] = checked
			if (extra.cant && extra.cant - selectedChecks === 0) currentChecks[index] = false

			onSelect &&
				onSelect(
					extra.options
						.map((extra: ExtraOpcional) => ({ title: extra.name, price: extra.price }))
						.filter((_c, eIndex: number) => currentChecks[eIndex])
				)

			return currentChecks
		})
	}

	return (
		<FormControl component='fieldset' required={extra.required}>
			<FormGroup>
				<FormLabel>
					{lang.components.products.info.select} {extra.cant && extra.cant - selectedChecks}
				</FormLabel>
				{extra.options.map((exOption: ExtraOpcional, exMO: number) => (
					<FormControlLabel
						onChange={handleChecks(exMO)}
						key={`exMo_${exMO}`}
						control={<Checkbox checked={checks[exMO]} name={exOption.name} />}
						label={`${exOption.name} +${badge}${exOption.price}`}
					/>
				))}
			</FormGroup>
		</FormControl>
	)
}

export default ExtraMultiple
