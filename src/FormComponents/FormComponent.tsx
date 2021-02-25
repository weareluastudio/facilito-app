// REACT
import React, {
	RefObject,
	MutableRefObject,
	useRef,
	AnimationEvent,
	ChangeEvent,
	useState,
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
import { useTheme } from '@material-ui/core/styles'
import Checkbox from '@material-ui/core/Checkbox'
import Tooltip from '@material-ui/core/Tooltip'
import Switch from '@material-ui/core/Switch'
import Radio from '@material-ui/core/Radio'

// CONTEXTO
import { useStrings } from 'Hooks/Context'

// COMPONENTS
import FormMultipleOptions from './MultipleOption'
import MultipleInput from './MultipleInput'
import ProductSlider from './ProductSlider'
import SectionText from './SectionText'
import Geolocation from './Geolocation'
import DatePicker from './DatePicker'
import TextInput from './TextInput'
import FormMedia from './Media'
import Coupon from './Coupon'

const FormComponent: React.FC<FormContainerProps> = (props: FormContainerProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// ESTADO
	const [required, setRequired] = useState<boolean>(props.required)

	// REFERENCIAS
	const enableUnMount: MutableRefObject<boolean> = useRef(false)
	const enableCopy: MutableRefObject<boolean> = useRef(false)
	const inputRef: RefObject<HTMLInputElement> = useRef(null)

	// ANIMAR COMPONENTE
	const animateDelete = () => {
		// ANIMAR
		if (inputRef.current) {
			inputRef.current.classList.add(Styles.deleteAnim)
			enableUnMount.current = true
		}
	}
	const animateCopy = () => {
		// ANIMAR
		if (inputRef.current) {
			inputRef.current.classList.add(Styles.copyAnim)
			enableCopy.current = true
		}
	}

	// ELIMINAR ANIMACIÓN
	const handleComponent = (ev: AnimationEvent) => {
		ev.persist()
		if (inputRef.current && props.onCopy && props.onDelete) {
			if (enableCopy.current) {
				enableCopy.current = false
				inputRef.current.classList.remove(Styles.copyAnim)
				props.onCopy()
			} else if (enableUnMount.current) {
				enableUnMount.current = false
				inputRef.current.classList.remove(Styles.deleteAnim)
				props.onDelete()
			}
		}
	}

	// CAMBIAR OBLIGATORIO
	const onRequired = (_ev: ChangeEvent<unknown>, checked: boolean) => {
		props.onRequired && props.onRequired(checked)
		setRequired(checked)
	}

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

	// OCULTAR OBLIGATORIO
	const hideRequired: boolean =
		props.name === 'title' ||
		props.name === 'video' ||
		props.name === 'image' ||
		props.name === 'coupons' ||
		props.name === 'geo'

	return (
		<div className={Styles.container} ref={inputRef} onAnimationEnd={handleComponent}>
			<div className={`${Styles.content} ${props.active ? Styles.active : Styles.inactive}`}>
				{props.active && (
					<div
						className={Styles.activeBar}
						style={{ background: theme.palette.secondary.main }}></div>
				)}
				<Tooltip title={lang.components.tooltips.drag} placement='right' arrow>
					<DragIndicator />
				</Tooltip>
				{props.name === 'short' ? (
					<TextInput
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'long' ? (
					<TextInput
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						isLong
						required={required}
					/>
				) : props.name === 'radios' ? (
					<FormMultipleOptions
						{...props}
						InputElement={Radio}
						onAddValue={sendComponent}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'checkboxes' ? (
					<FormMultipleOptions
						{...props}
						InputElement={Checkbox}
						onAddValue={sendComponent}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'select' ? (
					<FormMultipleOptions
						{...props}
						onAddValue={sendComponent}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'date' ? (
					<DatePicker
						{...props}
						onAddValue={sendComponent}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'link' ? (
					<SectionText
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
						isAnchor
					/>
				) : props.name === 'title' ? (
					<SectionText
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'image' ? (
					<FormMedia
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'video' ? (
					<FormMedia
						isVideo
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'products' ? (
					<ProductSlider
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				) : props.name === 'coupons' ? (
					<Coupon {...props} onWrite={sendComponent} preview={!props.active} required={required} />
				) : props.name === 'geo' ? (
					<Geolocation {...props} preview={!props.active} onWrite={sendComponent} />
				) : props.name === 'multiple' ? (
					<MultipleInput {...props} />
				) : (
					<TextInput
						{...props}
						onWrite={sendComponent}
						preview={!props.active}
						required={required}
					/>
				)}

				{props.name !== 'multiple' && props.active && (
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
									control={<Switch checked={required} color='primary' />}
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
