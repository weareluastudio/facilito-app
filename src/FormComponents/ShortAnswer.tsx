// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// ICONOS
import DeleteOutlineRounded from '@material-ui/icons/DeleteOutlineRounded'
import FilterNoneRounded from '@material-ui/icons/FilterNoneRounded'
import DragIndicator from '@material-ui/icons/DragIndicator'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import IconButton from '@material-ui/core/IconButton'
import Switch from '@material-ui/core/Switch'
import Input from '@material-ui/core/Input'

// CONTEXTO
import { useStrings } from 'Hooks/Context'

const ShortAnswer: React.FC<BlockComponent> = (props: BlockComponent) => {
	// STRINGS
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			<DragIndicator />
			<Input
				placeholder={props.label}
				className={Styles.label}
				id={`short_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
			/>
			<input
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={props.helper}
				id={`short_helper_${props.id}`}
			/>
			<div className={Styles.actions}>
				<IconButton>
					<FilterNoneRounded />
				</IconButton>
				<IconButton>
					<DeleteOutlineRounded />
				</IconButton>
				<FormControlLabel
					value='start'
					control={<Switch color='primary' />}
					label={lang.components.formInput.required}
					labelPlacement='start'
				/>
			</div>
		</div>
	)
}

export default ShortAnswer
