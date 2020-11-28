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
	onRequired: (index: number, required: boolean) => any
	onFile: (index: number, file: File) => any
	onDelete: (index: number) => any
	components: FormContainerProps[]
	onCopy: (index: number) => any
}

const ComponentsViewer: React.FC<ComponentsViewerProps> = (props: ComponentsViewerProps) => {
	// STRINGS
	const lang = useStrings()

	// GUARDAR
	const saveComponent = (index: number) => (
		component: keyof BlockComponent,
		val: string | string[]
	) => props.onChange(index, component, val)

	// BORRAR
	const deleteComponent = (index: number) => () => props.onDelete(index)

	// COPIAR
	const copyComponent = (index: number) => () => props.onCopy(index)

	// CAMBIAR OBLIGATORIO
	const changeRequired = (index: number) => (required: boolean) => props.onRequired(index, required)

	// SUBIR ARCHIVO
	const sendFile = (index: number) => (file: File) => props.onFile(index, file)

	return (
		<div
			className={Styles.container}
			style={{ height: props.components.length > 0 ? 'auto' : '175px' }}>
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
														onFile={sendFile(key)}
														onRequired={changeRequired(key)}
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
