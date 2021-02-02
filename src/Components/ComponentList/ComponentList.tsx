// REACT
import React, { CSSProperties } from 'react'

// ESTILOS
import Styles from './ComponentList.module.scss'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import { useTheme } from '@material-ui/core/styles'

// ICONOS
import AddCircleOutline from '@material-ui/icons/AddCircleOutline'

// DND
import { Droppable, Draggable, DroppableProvided } from 'react-beautiful-dnd'
// @ts-ignore
import NaturalDragAnimation from 'natural-drag-animation-rbdnd'

// HOOKS
import { useStrings } from 'Hooks/Context'

// INITIALS
import { getComponentsItems, selfComponents, width } from './Helpers/Initials'
import Buttons from './Components/Buttons'

// PROPIEDADES
interface ComponentListProps {
	onSelfComponent: (component: FormContainerProps) => unknown
}

const ComponentList: React.FC<ComponentListProps> = (props: ComponentListProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// COMPONENTES
	const componentsItems = getComponentsItems(lang)

	// ENVIAR COMPONENT
	const sendComponent = (index: number) => () => props.onSelfComponent(selfComponents[index])

	return (
		<div className={Styles.container}>
			<h2>{lang.newForm.dnd}</h2>
			<div className={Styles.sidebar}>
				<div className={Styles.selfComps}>
					<Buttons sendComponent={sendComponent} />
				</div>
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
