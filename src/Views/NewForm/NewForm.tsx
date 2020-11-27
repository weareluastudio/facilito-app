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
	const [components, setComponents] = useState<(FormContainerMediaProps | FormContainerProps)[]>([
		formComponentsList[0],
	])
	const [title, setTitle] = useState<string>('')

	// ON DRAG
	const onDragEnd = (res: DropResult) => {
		// COPIA
		const listCopy = components
		const tmpComponentsList = [...formComponentsList]

		// SPLICE
		if (res.destination?.index || res.destination?.index === 0) {
			if (res.source.droppableId === 'components') {
				const tmpComponent = { ...tmpComponentsList[res.source.index] }
				tmpComponent.id = Math.round(Math.random() * 100000)
				listCopy.splice(res.destination?.index, 0, tmpComponent)
			}

			// MOVER
			else if (res.source.droppableId === 'viewer') {
				// SPLICE
				const [reorderedItem] = listCopy.splice(res.source.index, 1)
				listCopy.splice(res.destination?.index, 0, reorderedItem)
			}

			// ACTUALIZAR
			setTimeout(() => setComponents(listCopy), 50)
			return
		}
		return
	}

	// BORRAR COMPONENTE
	const deleteComponent = (index: number) => {
		// COPIA
		const listCopy = components.filter((_item, key) => key !== index)

		// ACTUALIZAR
		setComponents(listCopy)
	}

	// COPIAR COMPONENTE
	const copyComponent = (index: number) => {
		// COPIA
		const listCopy = [...components]

		// SPLICE
		const reorderedItem = { ...listCopy[index] }
		reorderedItem.id = Math.round(Math.random() * 100_000)
		listCopy.splice(index + 1, 0, reorderedItem)

		// ACTUALIZAR
		setComponents(listCopy)
	}

	// AGREGAR COMPONENTES ESPACIALES
	const addSelfComponent = (component: FormContainerMediaProps | FormContainerProps) => {
		// COPIA
		const listCopy = [...components]
		const tmpComponent = { ...component }

		// ASIGNAR ID
		tmpComponent.id = Math.round(Math.random() * 100_000)

		// AGREGAR
		listCopy.push(tmpComponent)

		// ACTUALIZAR
		setComponents(listCopy)
	}

	return (
		<div className={Styles.container}>
			<FormTopbar onTitle={setTitle} />
			<DragDropContext onDragEnd={onDragEnd}>
				<div className={Styles.editor}>
					<div className={Styles.components}>
						<ComponentList onSelfComponent={addSelfComponent} />
					</div>
					<div className={Styles.viewer}>
						<div className={Styles.viewContent}>
							<FormHeader formTitle={title} />
							<ComponentsViewer
								components={components}
								onDelete={deleteComponent}
								onCopy={copyComponent}
							/>
						</div>
					</div>
				</div>
			</DragDropContext>
		</div>
	)
}

export default NewFormView
