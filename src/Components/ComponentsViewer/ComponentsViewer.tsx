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
}

const ComponentsViewer: React.FC<ComponentsViewerProps> = (props: ComponentsViewerProps) => {
	return (
		<div className={Styles.container}>
			<Droppable droppableId='viewer'>
				{(provided: DroppableProvided) => (
					<ul className={Styles.componentList} {...provided.droppableProps} ref={provided.innerRef}>
						{props.components.map(
							(componentProps: BlockComponent | MediaComponent, key: number) => (
								<Draggable index={key} draggableId={`component_${key}`} key={`component_${key}`}>
									{(provided) => (
										<div
											{...provided.draggableProps}
											{...provided.dragHandleProps}
											ref={provided.innerRef}>
											<FormComponent {...componentProps} id={key} />
										</div>
									)}
								</Draggable>
							)
						)}
					</ul>
				)}
			</Droppable>
		</div>
	)
}

export default ComponentsViewer
