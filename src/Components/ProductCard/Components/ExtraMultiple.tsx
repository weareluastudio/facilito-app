// REACT
import React, { useState } from 'react'

// HOOKS
import { useBadge, useLangCode, useStrings } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormControl from '@material-ui/core/FormControl'
import FormGroup from '@material-ui/core/FormGroup'
import Checkbox from '@material-ui/core/Checkbox'
import FormLabel from '@material-ui/core/FormLabel'

interface ExtraMultipleProps {
	extra: Extra
	showCaseMode?: boolean
	onSelect?: (extra: ExtraOpcional[] | undefined) => unknown
}

const ExtraMultiple = ({ extra, onSelect, showCaseMode }: ExtraMultipleProps) => {
	// ESTADO
	const [checks, setChecks] = useState<boolean[]>(Array(extra.options.length).fill(false))

	// STRINGS
	const lang = useStrings()
	const langCode = useLangCode()

	// BADGE
	const badge = useBadge()

	// LIMITE
	const selectedChecks = checks.filter((check: boolean) => check === true).length

	// ACTUALIZAR CHECKS
	const handleChecks = (index: number) => (_ev: React.ChangeEvent<{}>, checked: boolean) => {
		setChecks((checks: boolean[]) => {
			// COPIAR Y ASIGNAR
			const currentChecks = [...checks]
			currentChecks[index] = checked

			// LIMITAR A CANTIDAD
			if (extra.cant && extra.cant - selectedChecks === 0) currentChecks[index] = false

			// ITEMS
			const items: ExtraOpcional[] = extra.options
				.map((extra: ExtraOpcional) => ({ name: extra.name, price: extra.price }))
				.filter((_c, eIndex: number) => currentChecks[eIndex])

			// ENVIAR
			if (onSelect) {
				if (currentChecks.every((check: boolean) => !check)) onSelect(undefined)
				else onSelect(items)
			}

			return currentChecks
		})
	}

	return (
		<FormControl disabled={showCaseMode} component='fieldset' required={extra.required}>
			<FormGroup>
				{
					<FormLabel style={{ marginTop: '3px' }}>
						{extra.cant
							? `${lang.components.products.info.select} ${extra.cant - selectedChecks}`
							: langCode === 'es'
							? `Agrega ${extra.title}`
							: `Add ${extra.title}`}
					</FormLabel>
				}
				{extra.options.map((exOption: ExtraOpcional, exMO: number) => (
					<FormControlLabel
						onChange={handleChecks(exMO)}
						key={`exMo_${exMO}`}
						control={<Checkbox checked={checks[exMO]} name={exOption.name} />}
						label={`${exOption.name} ${exOption.price > 0 ? `+${badge}${exOption.price}` : ''}`}
					/>
				))}
			</FormGroup>
		</FormControl>
	)
}

export default ExtraMultiple
