// REACT
import React from 'react'

// ESTILOS
import Styles from './ComponentsViewer.module.scss'

// DND
import { Droppable, Draggable, DroppableProvided } from 'react-beautiful-dnd'

// COMPONENTES
import FormComponent from 'FormComponents/FormComponent'

// PROPIEDADES
interface ComponentsViewerProps {
	components: (BlockComponent | MediaComponent)[]
	onDelete: (index: number) => any
}

const ComponentsViewer: React.FC<ComponentsViewerProps> = (props: ComponentsViewerProps) => {
	// BORRAR
	const deleteComponent = (index: number) => () => props.onDelete(index)

	return (
		<div className={Styles.container}>
			<Droppable droppableId='viewer'>
				{(provided: DroppableProvided) => (
					<ul className={Styles.componentList} {...provided.droppableProps} ref={provided.innerRef}>
						{props.components.map(
							(componentProps: BlockComponent | MediaComponent, key: number) => (
								<Draggable
									index={key}
									draggableId={`component_${componentProps.id}`}
									key={`component_${componentProps.id}`}>
									{(provided) => (
										<div
											{...provided.draggableProps}
											{...provided.dragHandleProps}
											ref={provided.innerRef}>
											<FormComponent
												{...componentProps}
												id={componentProps.id}
												onDelete={deleteComponent(key)}
											/>
										</div>
									)}
								</Draggable>
							)
						)}
						{provided.placeholder}
					</ul>
				)}
			</Droppable>
		</div>
	)
}

export default ComponentsViewer
