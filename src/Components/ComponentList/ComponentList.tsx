// REACT
import React, { CSSProperties } from 'react'

// ESTILOS
import Styles from './ComponentList.module.scss'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import { useTheme } from '@material-ui/core/styles'
import Tooltip from '@material-ui/core/Tooltip'

// ICONOS
import ShoppingCartOutlined from '@material-ui/icons/ShoppingCartOutlined'
import ArrowDropDownCircle from '@material-ui/icons/ArrowDropDownCircle'
import RadioButtonChecked from '@material-ui/icons/RadioButtonChecked'
import AddCircleOutline from '@material-ui/icons/AddCircleOutline'
import SlideshowRounded from '@material-ui/icons/SlideshowRounded'
import ImageOutlined from '@material-ui/icons/ImageOutlined'
import TextFields from '@material-ui/icons/TextFields'
import ShortText from '@material-ui/icons/ShortText'
import CheckBox from '@material-ui/icons/CheckBox'
import Subject from '@material-ui/icons/Subject'
import Event from '@material-ui/icons/Event'
import Link from '@material-ui/icons/Link'

// DND
import { Droppable, Draggable, DroppableProvided } from 'react-beautiful-dnd'
// @ts-ignore
import NaturalDragAnimation from 'natural-drag-animation-rbdnd'

// HOOKS
import { useStrings } from 'Hooks/Context'

// GLOBALS
import { formComponentsList } from 'Env/FormInitials'

// PROPIEDADES
interface ComponentListProps {
	onSelfComponent: (component: FormContainerProps) => unknown
}

// LISTA DE COMPONENTES
const componentsExtended: FormComponentItemProps[] = [
	{
		icon: <Link />,
		text: '',
	},
	{
		icon: <TextFields />,
		text: '',
	},
	{
		icon: <ImageOutlined />,
		text: '',
	},
	{
		icon: <SlideshowRounded />,
		text: '',
	},
	{
		icon: <ShoppingCartOutlined />,
		text: '',
	},
]
let componentsItems: FormComponentItemProps[] = [
	{
		icon: <ShortText />,
		text: 'Respuesta corta',
	},
	{
		icon: <Subject />,
		text: 'Párrafo',
	},
	{
		icon: <RadioButtonChecked />,
		text: 'Varias opciones',
	},
	{
		icon: <CheckBox />,
		text: 'Casillas',
	},
	{
		icon: <ArrowDropDownCircle />,
		text: 'Desplegable',
	},
	{
		icon: <Event />,
		text: 'Fecha y Hora',
	},
]

// COMPONENTES ÚNICOS
const selfComponentsIcons: JSX.Element[] = [
	<AddCircleOutline />,
	<Link />,
	<TextFields />,
	<ImageOutlined />,
	<SlideshowRounded />,
	<ShoppingCartOutlined />,
]
const selfComponents: FormContainerProps[] = [
	formComponentsList[0],
	formComponentsList[6],
	formComponentsList[7],
	formComponentsList[8],
	formComponentsList[9],
	formComponentsList[10],
]

const width: number = window.innerWidth
componentsItems = width >= 850 ? componentsItems : [...componentsItems, ...componentsExtended]
const ComponentList: React.FC<ComponentListProps> = (props: ComponentListProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// TOOLTIPS
	const tooltips = [
		lang.components.tooltips.new,
		lang.components.tooltips.link,
		lang.components.tooltips.title,
		lang.components.tooltips.image,
		lang.components.tooltips.video,
		lang.components.tooltips.products,
	]

	// ENVIAR COMPONENT
	const sendComponent = (index: number) => () => props.onSelfComponent(selfComponents[index])

	// RESTO DE COMPONENTES
	const selfComponentButtons: JSX.Element[] = selfComponentsIcons.map(
		(icon: JSX.Element, key: number) => (
			<Tooltip placement='left' key={key} title={tooltips[key]} arrow>
				<IconButton
					style={key === 0 ? { background: theme.palette.primary.main } : undefined}
					onClick={sendComponent(key)}>
					{icon}
				</IconButton>
			</Tooltip>
		)
	)

	return (
		<div className={Styles.container}>
			<h2>{lang.newForm.dnd}</h2>
			<div className={Styles.sidebar}>
				<div className={Styles.selfComps}>{selfComponentButtons}</div>
				{width <= 850 && (
					<IconButton
						className={Styles.addBtnResponsive}
						style={{ background: theme.palette.primary.main }}
						onClick={sendComponent(0)}>
						<AddCircleOutline />
					</IconButton>
				)}
				<Droppable droppableId='components' isDropDisabled>
					{(provided: DroppableProvided) => (
						<ul
							className={Styles.componentList}
							{...provided.droppableProps}
							ref={provided.innerRef}>
							{componentsItems.map((item: FormComponentItemProps, key: number) => (
								<Draggable index={key} key={`cItem_${key}`} draggableId={`cItem_${key}`}>
									{(provided, snapshot) => (
										<NaturalDragAnimation style={provided.draggableProps.style} snapshot={snapshot}>
											{(style: CSSProperties) => (
												<div
													ref={provided.innerRef}
													{...provided.draggableProps}
													{...provided.dragHandleProps}
													className={Styles.itemDrag}
													style={style}>
													<div
														className={Styles.item}
														style={{
															borderColor: theme.palette.primary.main,
															color: theme.palette.primary.main,
														}}>
														{item.icon}
														<p>{item.text}</p>
													</div>
												</div>
											)}
										</NaturalDragAnimation>
									)}
								</Draggable>
							))}
							{provided.placeholder}
						</ul>
					)}
				</Droppable>
			</div>
		</div>
	)
}

export default ComponentList
