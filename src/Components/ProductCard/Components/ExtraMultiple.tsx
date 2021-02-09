// REACT
import React, { useState } from 'react'

// HOOKS
import { useBadge } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormControl from '@material-ui/core/FormControl'
import FormGroup from '@material-ui/core/FormGroup'
import Checkbox from '@material-ui/core/Checkbox'

interface ExtraMultipleProps {
	extra: Extra
	onSelect?: (extra: ExtraItem[]) => unknown
}

const ExtraMultiple = ({ extra, onSelect }: ExtraMultipleProps) => {
	// ESTADO
	const [checks, setChecks] = useState<boolean[]>(Array(extra.options.length).fill(false))

	// BADGE
	const badge = useBadge()

	// ACTUALIZAR CHECKS
	const handleChecks = (index: number) => (_ev: React.ChangeEvent<{}>, checked: boolean) => {
		setChecks((checks: boolean[]) => {
			const currentChecks = [...checks]
			currentChecks[index] = checked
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
		<FormControl component='fieldset'>
			<FormGroup>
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
