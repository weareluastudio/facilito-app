// REACT
import React, { CSSProperties } from 'react'

// ESTILOS
import Styles from './ComponentsViewer.module.scss'

// DND
import { Droppable, Draggable, DroppableProvided } from 'react-beautiful-dnd'
// @ts-ignore
import NaturalDragAnimation from 'natural-drag-animation-rbdnd'

// COMPONENTES
import FormComponent from 'FormComponents/FormComponent'

// ICONOS
import AddToPhotos from '@material-ui/icons/AddToPhotos'

// TEXTOS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES
interface ComponentsViewerProps {
	onChange: (index: number, component: keyof BlockComponent, val: string | string[]) => any
	components: FormContainerProps[]
	onDelete: (index: number) => any
	onCopy: (index: number) => any
}

const ComponentsViewer: React.FC<ComponentsViewerProps> = (props: ComponentsViewerProps) => {
	// STRINGS
	const lang = useStrings()

	// BORRAR, COPIAR Y GUARDAR
	const saveComponent = (index: number) => (
		component: keyof BlockComponent,
		val: string | string[]
	) => props.onChange(index, component, val)
	const deleteComponent = (index: number) => () => props.onDelete(index)
	const copyComponent = (index: number) => () => props.onCopy(index)

	return (
		<div className={Styles.container}>
			<Droppable droppableId='viewer'>
				{(provided: DroppableProvided) => (
					<ul className={Styles.componentList} {...provided.droppableProps} ref={provided.innerRef}>
						{props.components.length ? (
							props.components.map((componentProps: FormContainerProps, key: number) => (
								<Draggable
									index={key}
									draggableId={`component_${componentProps.id}`}
									key={`component_${componentProps.id}`}>
									{(provided, snapshot) => (
										<NaturalDragAnimation style={provided.draggableProps.style} snapshot={snapshot}>
											{(style: CSSProperties) => (
												<div
													ref={provided.innerRef}
													{...provided.draggableProps}
													{...provided.dragHandleProps}
													className={Styles.itemDrag}
													style={style}>
													<FormComponent
														{...componentProps}
														id={componentProps.id}
														onChange={saveComponent(key)}
														onCopy={copyComponent(key)}
														onDelete={deleteComponent(key)}
													/>
												</div>
											)}
										</NaturalDragAnimation>
									)}
								</Draggable>
							))
						) : (
							<div className={Styles.emptyList}>
								<AddToPhotos />
								<h2>{lang.newForm.emptyList}</h2>
							</div>
						)}
						{provided.placeholder}
					</ul>
				)}
			</Droppable>
		</div>
	)
}

export default ComponentsViewer
