// REACT
import React, {
	RefObject,
	MutableRefObject,
	TransitionEvent,
	useRef,
	AnimationEvent,
	useEffect,
	ChangeEvent,
} from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// ICONOS
import DeleteOutlineRounded from '@material-ui/icons/DeleteOutlineRounded'
import FilterNoneRounded from '@material-ui/icons/FilterNoneRounded'
import DragIndicator from '@material-ui/icons/DragIndicator'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import IconButton from '@material-ui/core/IconButton'
import Checkbox from '@material-ui/core/Checkbox'
import Tooltip from '@material-ui/core/Tooltip'
import Switch from '@material-ui/core/Switch'
import Radio from '@material-ui/core/Radio'

// CONTEXTO
import { useStrings } from 'Hooks/Context'

// COMPONENTS
import FormMultipleOptions from './MultipleOption'
import SectionTitle from './SectionTitle'
import ShortAnswer from './ShortAnswer'
import LongAnswer from './LongAnswer'
import FormMedia from './Media'

const FormComponent: React.FC<FormContainerProps> = (props: FormContainerProps) => {
	// STRINGS
	const lang = useStrings()

	// REFERENCIAS
	const enableUnMount: MutableRefObject<boolean> = useRef(false)
	const enableCopy: MutableRefObject<boolean> = useRef(false)
	const inputRef: RefObject<HTMLInputElement> = useRef(null)

	// ANIMAR COMPONENTE
	const animateDelete = () => {
		if (inputRef.current) {
			// ANIMAR
			inputRef.current.style.transitionTimingFunction = 'var(--transition)'
			inputRef.current.style.transitionDuration = '0.5s'
			inputRef.current.style.transform = 'translateX(-50px)'
			inputRef.current.style.opacity = '0'
			enableUnMount.current = true
		}
	}
	const animateCopy = () => {
		// ANIMAR
		if (inputRef.current) {
			inputRef.current.className = Styles.container + ' ' + Styles.copyAnim
			enableCopy.current = true
		}
	}

	// BORRAR
	const deleteComponent = (ev: TransitionEvent) => {
		ev.persist()
		if (enableUnMount.current && props.onDelete) props.onDelete()
	}

	// COPY
	const copyComponent = (ev: AnimationEvent) => {
		ev.persist()
		if (inputRef.current && enableCopy.current && props.onCopy) {
			enableCopy.current = false
			inputRef.current.classList.remove(Styles.copyAnim)
			props.onCopy()
		}
	}

	// CAMBIAR OBLIGATORIO
	const onRequired = (_ev: ChangeEvent<any>, checked: boolean) =>
		props.onRequired && props.onRequired(checked)

	// ENVIAR DATOS
	const sendComponent = (prop: keyof BlockComponent) => (value: ChangeEvent | string[]) => {
		// INPUT
		let val: string | string[] = ''
		if ('target' in value) {
			const inp: HTMLInputElement = value.target as HTMLInputElement
			val = inp.value.trim()
		} else val = value

		// ENVIAR
		if (props.onChange) props.onChange(prop, val)
	}

	// INICIAL
	useEffect(() => {
		if (inputRef.current) {
			inputRef.current.style.transitionTimingFunction = 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
			inputRef.current.style.transitionDuration = '0.3s'
			inputRef.current.style.transform = 'scale(1)'
		}
	}, [])

	// OCULTAR OBLIGATORIO
	const hideRequired: boolean =
		props.name === 'title' || props.name === 'video' || props.name === 'image'

	return (
		<div
			className={Styles.container}
			ref={inputRef}
			onTransitionEnd={deleteComponent}
			onAnimationEnd={copyComponent}>
			<div className={`${Styles.content} ${props.active ? Styles.active : Styles.inactive}`}>
				<Tooltip title={lang.components.tooltips.drag} placement='right' arrow>
					<DragIndicator />
				</Tooltip>
				{props.name === 'short' ? (
					<ShortAnswer {...props} onWrite={sendComponent} preview={!props.active} />
				) : props.name === 'long' ? (
					<LongAnswer {...props} onWrite={sendComponent} preview={!props.active} />
				) : props.name === 'radios' ? (
					<FormMultipleOptions
						{...props}
						InputElement={Radio}
						onAddValue={sendComponent}
						onWrite={sendComponent}
						preview={!props.active}
					/>
				) : props.name === 'checkbox' ? (
					<FormMultipleOptions
						{...props}
						InputElement={Checkbox}
						onAddValue={sendComponent}
						onWrite={sendComponent}
						preview={!props.active}
					/>
				) : props.name === 'select' ? (
					<FormMultipleOptions
						{...props}
						onAddValue={sendComponent}
						onWrite={sendComponent}
						preview={!props.active}
					/>
				) : props.name === 'title' ? (
					<SectionTitle {...props} onWrite={sendComponent} preview={!props.active} />
				) : props.name === 'image' ? (
					<FormMedia {...props} onWrite={sendComponent} preview={!props.active} />
				) : props.name === 'video' ? (
					<FormMedia isVideo {...props} onWrite={sendComponent} preview={!props.active} />
				) : (
					<ShortAnswer {...props} onWrite={sendComponent} preview={!props.active} />
				)}

				{props.active && (
					<div className={Styles.actions}>
						<Tooltip title={lang.components.tooltips.copy} placement='top' arrow>
							<IconButton onClick={animateCopy}>
								<FilterNoneRounded />
							</IconButton>
						</Tooltip>
						<Tooltip title={lang.components.tooltips.delete} placement='top' arrow>
							<IconButton onClick={animateDelete}>
								<DeleteOutlineRounded />
							</IconButton>
						</Tooltip>
						{!hideRequired && (
							<Tooltip title={lang.components.tooltips.required} placement='top' arrow>
								<FormControlLabel
									value='start'
									onChange={onRequired}
									control={<Switch defaultChecked={props.required} color='primary' />}
									label={lang.components.formInput.required}
									labelPlacement='start'
								/>
							</Tooltip>
						)}
					</div>
				)}
			</div>
		</div>
	)
}

export default FormComponent
