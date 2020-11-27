// REACT
import React, { CSSProperties } from 'react'

// ESTILOS
import Styles from './ComponentList.module.scss'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'

// ICONOS
import ArrowDropDownCircle from '@material-ui/icons/ArrowDropDownCircle'
import RadioButtonChecked from '@material-ui/icons/RadioButtonChecked'
import AddCircleOutline from '@material-ui/icons/AddCircleOutline'
import SlideshowRounded from '@material-ui/icons/SlideshowRounded'
import ImageOutlined from '@material-ui/icons/ImageOutlined'
import TextFields from '@material-ui/icons/TextFields'
import ShortText from '@material-ui/icons/ShortText'
import CheckBox from '@material-ui/icons/CheckBox'
import Subject from '@material-ui/icons/Subject'

// DND
import { Droppable, Draggable, DroppableProvided } from 'react-beautiful-dnd'
// @ts-ignore
import NaturalDragAnimation from 'natural-drag-animation-rbdnd'

// HOOKS
import { useStrings } from 'Hooks/Context'

// GLOBALS
import { formComponentsList } from 'Env/Globals'

// PROPIEDADES
interface ComponentListProps {
	onSelfComponent: (component: FormContainerMediaProps | FormContainerProps) => any
}

// LISTA DE COMPONENTES
const componentsItems: FormComponentItemProps[] = [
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
]

// COMPONENTES ÚNICOS
const selfComponentsIcons: JSX.Element[] = [
	<AddCircleOutline />,
	<TextFields />,
	<ImageOutlined />,
	<SlideshowRounded />,
]
const selfComponents: (FormContainerMediaProps | FormContainerProps)[] = [
	formComponentsList[0],
	formComponentsList[6],
	formComponentsList[7],
	formComponentsList[8],
]

const ComponentList: React.FC<ComponentListProps> = (props: ComponentListProps) => {
	// STRINGS
	const lang = useStrings()

	// ENVIAR COMPONENT
	const sendComponent = (index: number) => () => props.onSelfComponent(selfComponents[index])

	// RESTO DE COMPONENTES
	const selfComponentButtons: JSX.Element[] = selfComponentsIcons.map(
		(icon: JSX.Element, key: number) => (
			<IconButton key={key} onClick={sendComponent(key)}>
				{icon}
			</IconButton>
		)
	)

	return (
		<div className={Styles.container}>
			<h2>{lang.newForm.dnd}</h2>
			<div className={Styles.sidebar}>
				<ul className={Styles.selfComps}>{selfComponentButtons}</ul>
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
													<div className={Styles.item}>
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
