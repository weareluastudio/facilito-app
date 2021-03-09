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
import Tooltip from '@material-ui/core/Tooltip'
import Switch from '@material-ui/core/Switch'

// CONTEXTO
import { useStrings } from 'Hooks/Context'
import FormContext from 'Views/NewForm/Helpers/Context'

// UTILS
import { getComponent, getComponentIcon } from 'Views/NewForm/Components/ComponentSwitcher'

const FormComponent: React.FC<FormContainerProps> = (props: FormContainerProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// ESTADO
	const [required, setRequired] = useState<boolean>(props.required)

	// REFERENCIA DE ANIMACIÓN
	const enableUnMount: MutableRefObject<boolean> = useRef(false)

	// REFERENCIA DE COPIA
	const enableCopy: MutableRefObject<boolean> = useRef(false)

	// REFERENCIA A COMPONENT
	const formComponentRef: RefObject<HTMLInputElement> = useRef(null)

	// ANIMAR BORRAR
	const animateDelete = () => {
		// ANIMAR
		if (formComponentRef.current) {
			formComponentRef.current.classList.add(Styles.deleteAnim)
			enableUnMount.current = true
		}
	}

	// ANIMAR COPIA
	const animateCopy = () => {
		// ANIMAR
		if (formComponentRef.current) {
			formComponentRef.current.classList.add(Styles.copyAnim)
			enableCopy.current = true
		}
	}

	// ELIMINAR ANIMACIÓN
	const handleComponent = (ev: AnimationEvent) => {
		ev.persist()
		if (formComponentRef.current && props.onCopy && props.onDelete) {
			if (enableCopy.current) {
				enableCopy.current = false
				formComponentRef.current.classList.remove(Styles.copyAnim)
				props.onCopy()
			} else if (enableUnMount.current) {
				enableUnMount.current = false
				formComponentRef.current.classList.remove(Styles.deleteAnim)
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
		props.name === 'geo'

	return (
		<div className={Styles.container} ref={formComponentRef} onAnimationEnd={handleComponent}>
			<div className={`${Styles.content} ${props.active ? Styles.active : Styles.inactive}`}>
				{/* BARRA DE ACTIVO */}
				{props.active && (
					<div
						className={Styles.activeBar}
						style={{ background: theme.palette.secondary.main }}></div>
				)}

				{/* ICONO */}
				<div style={props.active ? { right: '20px' } : undefined} className={Styles.componentIcon}>
					{getComponentIcon(props.name)}
				</div>

				{/* ICONO DE MOVER */}
				<Tooltip title={lang.components.tooltips.drag} placement='right' arrow>
					<DragIndicator />
				</Tooltip>

				{/* CONTENIDO COMPONENTE */}
				<FormContext.Provider
					value={{
						...props,
						onWrite: sendComponent,
						preview: !props.active,
						required: required,
						onAddValue: sendComponent,
					}}>
					{getComponent(props.name)}
				</FormContext.Provider>

				{/* BOTONES DE ACCIÓN */}
				{props.name !== 'multiple' && props.active && (
					<div className={Styles.actions}>
						{/* BOTÓN DE COPIAR */}
						<Tooltip title={lang.components.tooltips.copy} placement='top' arrow>
							<IconButton onClick={animateCopy}>
								<FilterNoneRounded />
							</IconButton>
						</Tooltip>

						{/* BOTÓN DE BORRAR */}
						<Tooltip title={lang.components.tooltips.delete} placement='top' arrow>
							<IconButton onClick={animateDelete}>
								<DeleteOutlineRounded />
							</IconButton>
						</Tooltip>

						{/* SWITCH DE OBLIGATORIO */}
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
