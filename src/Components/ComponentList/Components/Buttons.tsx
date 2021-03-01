// REACT
import React from 'react'

// MATERIAL
import Tooltip from '@material-ui/core/Tooltip'
import { useTheme } from '@material-ui/core/styles'

// HOOKS
import { useStrings } from 'Hooks/Context'

// INITIALS
import { getTooltips, selfComponentsIcons } from '../Helpers/Initials'
import IconButton from '@material-ui/core/IconButton'

// PROPIEDADES
interface ButtonsProps {
	sendComponent: (index: number) => () => unknown
}

const Buttons = (props: ButtonsProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// TOOLTIPS
	const tooltips = getTooltips(lang)

	return (
		<>
			{selfComponentsIcons.map((icon: JSX.Element, key: number) => (
				<Tooltip placement='left' key={key} title={tooltips[key]} arrow>
					<IconButton
						style={key === 0 ? { background: theme.palette.primary.main } : undefined}
						onClick={props.sendComponent(key)}>
						{icon}
					</IconButton>
				</Tooltip>
			))}
		</>
	)
}

export default Buttons
