// REACT
import React, { MutableRefObject, RefObject, useEffect, useMemo, useRef, useState } from 'react'

// ESTILOS
import Styles from './NewForm.module.scss'

// COMPONENTES
import ComponentsViewer from 'Components/ComponentsViewer/ComponentsViewer'
import ComponentList from 'Components/ComponentList/ComponentList'
import CustomizeMenu from 'Components/CustomizeMenu/CustomizeMenu'
import FormTopbar from 'Components/FormTopbar/FormTopbar'
import FormHeader from 'Components/FormHeader/FormHeader'

// DND
import { DragDropContext, DropResult } from 'react-beautiful-dnd'

// LISTA DE COMPONENTES POR DEFECTO
import { formComponentsList, initialFormData } from 'Env/FormInitials'
import { extractFormComponent, getQRCode, splitBackgroundColors } from 'Utils/Tools'

// HOOKS
import { useUser, useCompany, useStrings } from 'Hooks/Context'

// UTILS
import saveFormSchema, { readFormSchema, replaceFormID } from 'Utils/Forms'
import { createMuiTheme } from '@material-ui/core/styles'
import { ThemeProvider } from '@material-ui/core'

// PROPIEDADES
interface FormViewProps {
	id: string
	formTitle?: string
}

// ESTADO
interface CustomFormState {
	title: string
	banner: string
	background: string
	description: string
}
const initialCustomFormState: CustomFormState = {
	title: initialFormData.title,
	banner: '',
	description: '',
	background:
		'transparent linear-gradient(042deg, #346898 0%, #511F73 100%) 0% 0% no-repeat padding-box',
}

const NewFormView = ({ id, formTitle }: FormViewProps) => {
	// COMPANY USER
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// ESTADOS
	const [components, setComponents] = useState<FormContainerProps[]>([formComponentsList[10]])
	const [formProps, setFormProps] = useState<CustomFormState>(initialCustomFormState)
	const [openCustomized, setOpenCustomized] = useState<boolean>(false)

	// REFERENCIAS
	const componentsList: MutableRefObject<BlockComponent[]> = useRef([
		extractFormComponent(formComponentsList[10]),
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
				// CREAR COMPONENTE TEMPORAL
				const tmpComponent = { ...tmpComponentsList[res.source.index] }
				tmpComponent.id = Math.round(Math.random() * 100000)

				// AGREGAR A ESTADO Y REFERENCIA
				listCopy.splice(res.destination?.index, 0, tmpComponent)
				componentsList.current.splice(res.destination?.index, 0, extractFormComponent(tmpComponent))
			}

			// MOVER
			else if (res.source.droppableId === 'viewer') {
				// COMPONENTE TEMPORAL
				const [reorderedItem] = listCopy.splice(res.source.index, 1)
				const [reorderedRefItem] = componentsList.current.splice(res.source.index, 1)

				// AGREGAR A ESTADO Y REFERENCIA
				listCopy.splice(res.destination?.index, 0, reorderedItem)
				componentsList.current.splice(
					res.destination?.index,
					0,
					extractFormComponent(reorderedRefItem)
				)
			}

			// ACTUALIZAR
			setComponents(listCopy)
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

		// COMPONENTE TEMPORAL
		const reorderedItem = { ...listCopy[index] }
		reorderedItem.id = Math.round(Math.random() * 100_000)

		// AGREGAR A ESTADO Y REFERENCIA
		listCopy.splice(index + 1, 0, reorderedItem)
		componentsList.current.splice(index + 1, 0, extractFormComponent(reorderedItem))

		// ACTUALIZAR
		setComponents(listCopy)
	}

	// CAMBIAR OBLIGATORIO
	const changeRequiredComponent = (index: number, required: boolean) =>
		(componentsList.current[index].required = required)

	// EVENTO AL SUBIR ARCHIVO
	const saveSrcComponent = (index: number, src: string) => (componentsList.current[index].src = src)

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
		val: string | string[] | boolean[] | number | (Date | null)[] | Product[]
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

	// GUARDAR FORMULARIO EN CLOUD
	const saveFormOnCloud = async (ctrl: boolean) => {
		// BUSCAR ERRORES
		if (ctrl) {
			// ERROR
			let emptyError: boolean = false

			// RECORRER
			const componentsCopy = [...componentsList.current]
			componentsCopy.forEach((component: BlockComponent) => {
				if (component.name !== 'multiple') {
					if (component.name !== 'image' && component.name !== 'video') {
						if (component.label.length === 0)
							// ERROR
							emptyError = true
						if (component.name === 'link') {
							if (component.href?.length === 0) emptyError = true
						} else if (component.name === 'date') {
							if (!component.time || !component.duration || component.duration === 0)
								emptyError = true
						} else if (component.helper.length === 0 && !component.values) emptyError = true
						if (component.values && component.values[0] === '') emptyError = true
					} else if (!component.alt || component.alt?.length === 0) emptyError = true
				}
			})

			// ALERTA DE ERROR
			if (emptyError) window.Alert({ ...lang.newForm.emptyAlert, type: 'error' })
		}

		// GUARDAR
		formData.current.components = componentsList.current
		if (company) await saveFormSchema(company?.url, formData.current)
	}

	// GUARDAR EN CLOUD
	useEffect(() => {
		// ASIGNAR DATOS NORMALES
		formData.current.id = id
		formData.current.url = id
		formData.current.company = {
			name: company?.name || '',
			picture: company?.picture || null,
			user: user?.email || '',
		}
		if (formTitle) formData.current.title = formTitle

		// CREAR
		const setQRCode = () =>
			getQRCode(`${window.location.origin}/f/${company?.url}/${formData.current.url}`).then(
				(url: string) => (formData.current.qr = url)
			)

		// LEER FORMULARIO
		if (company?.url)
			readFormSchema(company?.url, formData.current.id).then((form: Form | undefined) => {
				if (form) {
					// GUARDAR EN REFERENCIAS
					formData.current = form
					componentsList.current = form.components

					// CREAR CÓDIGO QR
					if (!form.qr.length) setQRCode()

					// ACTUALIZAR ESTADOS
					setComponents(form.components)
					setFormProps({
						title: form.title,
						description: form.description,
						background: form.background,
						banner: form.banner,
					})
				} else {
					setQRCode().then(() => {
						setFormProps({
							title: formData.current.title,
							description: formData.current.description,
							background: formData.current.background,
							banner: formData.current.banner,
						})
					})
				}
			})
	}, [company, id, user, formTitle])

	// OBTENER COLORES
	const { background } = formProps
	const defColors: [string, string, string] = useMemo(() => splitBackgroundColors(background), [
		background,
	])
	const theme = useMemo(
		() =>
			createMuiTheme({
				palette: {
					primary: {
						main: defColors[0],
					},
					secondary: {
						main: defColors[1],
					},
					info: {
						main: defColors[1],
					},
				},
			}),
		[defColors]
	)

	// GUARDA TITULO
	const setTitle = (title: string) => {
		formData.current.title = title
		setFormProps((prevProps: CustomFormState) => ({ ...prevProps, title }))
	}

	// GUARDAR MÉTODOS DE ENVIÓ
	const saveSendMethods = (answersConnection?: ConnectionMethods) => {
		if (!answersConnection) delete formData.current.answersConnection
		else formData.current.answersConnection = answersConnection
	}

	// CAMBIAR COLOR DE FONDO
	const changeBackground = (background: string) => {
		formData.current.background = background
		setFormProps((prevProps: CustomFormState) => ({ ...prevProps, background }))
	}

	// CAMBIAR BANNER DE FONDO
	const changeBanner = (banner: string) => {
		formData.current.banner = banner
		setFormProps((prevProps: CustomFormState) => ({ ...prevProps, banner }))
	}

	// CAMBIAR OPCIONES DE INPUTS CON DATOS PERSONALES
	const setPersonalInputs = (personalOptions: FormPersonalData) =>
		(formData.current.includePersonalData = personalOptions)

	// ACTUALIZAR ID DE FORMULARIO
	const setId = async (newUrl: string) => {
		// COPIAR Y ASIGNAR
		const id: string = formData.current.id
		formData.current.url = newUrl

		// REMPLAZARn
		if (company?.url) {
			// REMPLAZAR
			await replaceFormID(company.url, id, newUrl)
			// CREAR QR NUEVO
			const qrUrl = await getQRCode(
				`${window.location.origin}/f/${company?.url}/${formData.current.url}`
			)
			formData.current.qr = qrUrl

			// GUARDAR
			await saveFormOnCloud(false)

			// ACTUALIZAR
			setFormProps(formProps)
		}
	}

	// PUBLICAR
	const onPublish = (published: boolean) => (formData.current.public = published)

	// ABRIR MENU DE PERSONALIZAR
	const handleCustomizeMenu = (open: boolean) => () => {
		setOpenCustomized(open)
		if (!open) saveFormOnCloud(false)
	}

	return (
		<div className={Styles.container}>
			<ThemeProvider theme={theme}>
				<FormTopbar
					url={formData.current.url}
					id={formData.current.id}
					onChangeURL={setId}
					onTitle={setTitle}
					onPublish={onPublish}
					onSave={saveFormOnCloud}
					formQR={formData.current.qr}
					onCustomize={handleCustomizeMenu(true)}
					public={formData.current.public}
					onAnswersConnection={saveSendMethods}
					answersConnection={formData.current.answersConnection}
					defValue={formProps.title !== initialFormData.title ? formProps.title : undefined}
				/>
				<DragDropContext onDragEnd={onDragEnd}>
					<div className={Styles.editor}>
						<div className={Styles.components}>
							<div
								className={Styles.compsContent}
								style={{ left: `${openCustomized ? '-100%' : '0'}` }}>
								<ComponentList onSelfComponent={addSelfComponent} />
								<CustomizeMenu
									id={id}
									onBack={handleCustomizeMenu(false)}
									onBanner={changeBanner}
									defaultBanner={formProps.banner}
									onColor={changeBackground}
									defaultBackground={formProps.background}
								/>
							</div>
						</div>
						<div
							className={Styles.viewer}
							ref={viewerRef}
							style={{
								background: formProps.background.startsWith('transparent linear-gradient')
									? formProps.background
									: `url(${formProps.background}) center center/cover no-repeat fixed`,
							}}>
							<div className={Styles.viewContent}>
								<FormHeader
									banner={formProps.banner}
									formTitle={formProps.title}
									formDescription={formProps.description}
									onChangeDescription={saveDescription}
								/>
								<ComponentsViewer
									personalOptions={formData.current.includePersonalData}
									onChangePersonalOptions={setPersonalInputs}
									onRequired={changeRequiredComponent}
									onChange={saveComponentProps}
									onDelete={deleteComponent}
									onFile={saveSrcComponent}
									components={components}
									onCopy={copyComponent}
									formId={id}
								/>
							</div>
						</div>
					</div>
				</DragDropContext>
			</ThemeProvider>
		</div>
	)
}

export default NewFormView
