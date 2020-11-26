// REACT
import React, { RefObject, MutableRefObject, TransitionEvent, useRef } from 'react'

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

// PROPIEDADES
interface FormComponentProps extends BlockComponent {
	onDelete: () => any
}

const ShortAnswer: React.FC<FormComponentProps> = (props: FormComponentProps) => {
	// STRINGS
	const lang = useStrings()

	// REFERENCIAS
	const inputRef: RefObject<HTMLInputElement> = useRef(null)
	const enableUnMount: MutableRefObject<boolean> = useRef(false)

	// ANIMAR COMPONENTE
	const animateDelete = () => {
		if (inputRef.current) {
			// ANIMAR
			inputRef.current.style.transform = 'translateX(-50px)'
			inputRef.current.style.opacity = '0'
			enableUnMount.current = true
		}
	}

	// BORRAR
	const deleteComponent = (ev: TransitionEvent) => {
		ev.persist()
		if (enableUnMount.current) props.onDelete()
	}

	return (
		<div className={Styles.container} ref={inputRef} onTransitionEnd={deleteComponent}>
			<div className={Styles.content}>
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
					<IconButton onClick={animateDelete}>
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
		</div>
	)
}

export default ShortAnswer
