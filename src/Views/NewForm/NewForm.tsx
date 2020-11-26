// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './NewForm.module.scss'

// COMPONENTES
import ComponentsViewer from 'Components/ComponentsViewer/ComponentsViewer'
import ComponentList from 'Components/ComponentList/ComponentList'
import FormTopbar from 'Components/FormTopbar/FormTopbar'
import FormHeader from 'Components/FormHeader/FormHeader'

// DND
import { DragDropContext, DropResult } from 'react-beautiful-dnd'

// LISTA DE COMPONENTES POR DEFECTO
import { formComponentsList } from 'Env/Globals'

const NewFormView = () => {
	// ESTADOS
	const [components, setComponents] = useState<(BlockComponent | MediaComponent)[]>([
		formComponentsList[0],
	])
	const [title, setTitle] = useState<string>('')

	// ON DRAG
	const onDragEnd = (res: DropResult) => {
		// COPIA
		const listCopy = components

		// SPLICE
		if (res.destination?.index || res.destination?.index === 0) {
			if (res.source.droppableId === 'components')
				listCopy.splice(res.destination?.index, 0, formComponentsList[res.source.index])
			// MOVER
			else if (res.source.droppableId === 'viewer') {
				// SPLICE
				const [reorderedItem] = listCopy.splice(res.source.index, 1)
				listCopy.splice(res.destination?.index, 0, reorderedItem)
			}

			// ACTUALIZAR
			setComponents(listCopy)
			return
		}
		return
	}

	return (
		<div className={Styles.container}>
			<FormTopbar onTitle={setTitle} />
			<DragDropContext onDragEnd={onDragEnd}>
				<div className={Styles.editor}>
					<div className={Styles.components}>
						<ComponentList />
					</div>
					<div className={Styles.viewer}>
						<div className={Styles.viewContent}>
							<FormHeader formTitle={title} />
							<ComponentsViewer components={components} />
						</div>
					</div>
				</div>
			</DragDropContext>
		</div>
	)
}

export default NewFormView
