// REACT
import React, { MutableRefObject, RefObject, useEffect, useRef, useState } from 'react'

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
import { formComponentsList, initialFormData } from 'Env/FormInitials'
import { extractFormComponent } from 'Utils/Tools'

// HOOKS
import { useUser, useCompany } from 'Hooks/Context'
import saveForm, { readForm } from 'Utils/Forms'
import savePicture from 'Utils/Storage'

// PROPIEDADES
interface FormViewProps {
	id: string
}

// ESTADO
interface CustomFormState {
	title: string
	description: string
	background: string
}
const initialCustomFormState: CustomFormState = {
	title: initialFormData.title,
	description: '',
	background: '#511F73',
}

const NewFormView = ({ id }: FormViewProps) => {
	// COMPANY USER
	const company = useCompany()
	const user = useUser()

	// ESTADOS
	const [components, setComponents] = useState<FormContainerProps[]>([formComponentsList[0]])
	const [formProps, setFormProps] = useState<CustomFormState>(initialCustomFormState)

	// REFERENCIAS
	const componentsList: MutableRefObject<BlockComponent[]> = useRef([
		extractFormComponent(formComponentsList[0]),
	])
	const viewerRef: RefObject<HTMLDivElement> = useRef(null)
	const formData: MutableRefObject<Form> = useRef({ ...initialFormData })

	// ON DRAG
	const onDragEnd = (res: DropResult) => {
		// COPIA
		const listCopy = [...components]
		const tmpComponentsList = [...formComponentsList]

		// SPLICE
		if (res.destination?.index || res.destination?.index === 0) {
			if (res.source.droppableId === 'components') {
				const tmpComponent = { ...tmpComponentsList[res.source.index] }
				tmpComponent.id = Math.round(Math.random() * 100000)
				listCopy.splice(res.destination?.index, 0, tmpComponent)
				componentsList.current.splice(res.destination?.index, 0, extractFormComponent(tmpComponent))
			}

			// MOVER
			else if (res.source.droppableId === 'viewer') {
				// SPLICE
				const [reorderedItem] = listCopy.splice(res.source.index, 1)
				const [reorderedRefItem] = componentsList.current.splice(res.source.index, 1)
				listCopy.splice(res.destination?.index, 0, reorderedItem)
				componentsList.current.splice(
					res.destination?.index,
					0,
					extractFormComponent(reorderedRefItem)
				)
			}

			// ACTUALIZAR
			setTimeout(() => setComponents(listCopy), 50)
		}
	}

	// BORRAR COMPONENTE
	const deleteComponent = (index: number) => {
		// COPIA
		const listCopy = [...components].filter((_item, key) => key !== index)
		componentsList.current = componentsList.current.filter((_item, key) => key !== index)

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
		componentsList.current.splice(index + 1, 0, extractFormComponent(reorderedItem))

		// ACTUALIZAR
		setComponents(listCopy)
	}

	// GUARDAR ARCHIVO
	const saveFile = (index: number, file: File) => {
		if (company?.url)
			savePicture(file, company?.url, componentsList.current[index].id).then(
				(url: string) => (componentsList.current[index].src = url)
			)
	}

	// CAMBIAR OBLIGATORIO
	const changeRequiredComponent = (index: number, required: boolean) =>
		(componentsList.current[index].required = required)

	// AGREGAR COMPONENTES ESPACIALES
	const addSelfComponent = (component: FormContainerProps) => {
		// COPIA
		const listCopy = [...components]
		const tmpComponent = { ...component }

		// ASIGNAR ID
		tmpComponent.id = Math.round(Math.random() * 100_000)

		// AGREGAR
		listCopy.push(tmpComponent)
		setTimeout(() => {
			if (viewerRef.current) viewerRef.current.scrollTo({ top: 100000, behavior: 'smooth' })
		}, 100)

		// ACTUALIZAR Y GUARDAR
		componentsList.current.push(extractFormComponent(tmpComponent))
		setComponents(listCopy)
	}

	// GUARDAR DATOS DE COMPONENTES
	const saveComponentProps = (
		index: number,
		component: keyof BlockComponent,
		val: string | string[]
	) => {
		// BUSCAR REFERENCIAS EN ESTADO
		const listCopy: BlockComponent[] = [...components].map((component: FormContainerProps) => {
			const original: BlockComponent | undefined = componentsList.current.find(
				(refComponent: BlockComponent) => refComponent.id === component.id
			)
			return original || component
		})

		// REMPLAZAR
		//@ts-ignore
		listCopy[index][component] = val

		// FILTRAR
		const listFiltered = listCopy.map((containerProps: FormContainerProps) =>
			extractFormComponent(containerProps)
		)

		/// GUARDAR
		componentsList.current = listFiltered
	}

	// GUARDAR DESCRIPCIÓN
	const saveDescription = (description: string) => (formData.current.description = description)

	// GUARDAR EN CLOUD
	useEffect(() => {
		// INTERVALO
		const interval = setInterval(() => {
			// GUARDAR
			formData.current.components = componentsList.current
			console.log(formData.current)
			if (company) saveForm(company?.url, id, formData.current)
		}, 60_000)

		// ASIGNAR DATOS NORMALES
		formData.current.id = id
		formData.current.company = {
			name: company?.name || '',
			picture: company?.picture || null,
			user: user?.email || '',
		}

		// LEER FORMULARIO
		if (company?.url)
			readForm(company?.url, id).then((form: Form | undefined) => {
				if (form) {
					// GUARDAR EN REFERENCIAS
					formData.current = form
					componentsList.current = form.components

					// ACTUALIZAR ESTADOS
					setComponents(form.components)
					setFormProps({
						title: form.title,
						description: form.description,
						background: form.background,
					})
				}
			})

		// LIMPIAR
		return () => {
			clearInterval(interval)
		}
	}, [company, id, user])

	// GUARDA TITULO
	const setTitle = (title: string) =>
		setFormProps((prevProps: CustomFormState) => ({ ...prevProps, title }))

	useEffect(() => {
		formData.current.title = formProps.title
	}, [formProps])

	return (
		<div className={Styles.container}>
			<FormTopbar
				onTitle={setTitle}
				defValue={formProps.title !== initialFormData.title ? formProps.title : undefined}
			/>
			<DragDropContext onDragEnd={onDragEnd}>
				<div className={Styles.editor}>
					<div className={Styles.components}>
						<ComponentList onSelfComponent={addSelfComponent} />
					</div>
					<div className={Styles.viewer} ref={viewerRef}>
						<div className={Styles.viewContent}>
							<FormHeader
								formTitle={formProps.title}
								formDescription={formProps.description}
								onChangeDescription={saveDescription}
							/>
							<ComponentsViewer
								onRequired={changeRequiredComponent}
								onChange={saveComponentProps}
								onDelete={deleteComponent}
								components={components}
								onCopy={copyComponent}
								onFile={saveFile}
							/>
						</div>
					</div>
				</div>
			</DragDropContext>
		</div>
	)
}

export default NewFormView
