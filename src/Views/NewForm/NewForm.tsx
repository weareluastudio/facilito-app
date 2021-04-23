// REACT
import React, { MutableRefObject, RefObject, useMemo, useRef, useState } from 'react'

// ESTILOS
import Styles from './NewForm.module.scss'

// ASSETS
import Logo from 'Assets/brand/logo.png'

// COMPONENTES
import ComponentsViewer from 'Components/ComponentsViewer/ComponentsViewer'
import ComponentList from 'Components/ComponentList/ComponentList'
import CustomizeMenu from 'Components/CustomizeMenu/CustomizeMenu'
import FormTopbar from 'Components/FormTopbar/FormTopbar'
import FormHeader from 'Components/FormHeader/FormHeader'

// DND
import { DragDropContext, DropResult } from 'react-beautiful-dnd'

// LISTA DE COMPONENTES POR DEFECTO
import { extractFormComponent, splitBackgroundColors } from 'Utils/Tools'
import { formComponentsList, initialFormData } from 'Env/FormInitials'

// HOOKS
import { useUser, useCompany, useStrings } from 'Hooks/Context'

// MATERIAL
import CircularProgress from '@material-ui/core/CircularProgress/CircularProgress'
import { ThemeProvider } from '@material-ui/core'

// UTILS
import { generateTheme } from 'Utils/Tools'
import { onDragEnd } from './Helpers/DnD'
import {
	copyComponent,
	deleteComponent,
	addSelfComponent,
	saveComponentProps,
} from './Helpers/ComponentTools'
import { updateCheckoutOptions, updatePersonalInputs, updateUrl } from './Helpers/FormProps'
import { initialCustomFormState } from './Helpers/Initials'
import { saveFormOnCloud } from './Helpers/Cloud'
import { useCloudForm } from './Helpers/Hooks'

// PROPIEDADES
interface FormViewProps {
	id: string
	formTitle?: string
}

const NewFormView = ({ id, formTitle }: FormViewProps) => {
	// EMPRESA, STRINGS Y USUARIO
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// LISTA DE COMPONENTES
	const [components, setComponents] = useState<FormContainerProps[]>([formComponentsList[13]])

	// SPLASH
	const [openSplash, setOpenSplash] = useState<boolean>(true)

	// PROPIEDADES DEL FORMULARIO
	const [formProps, setFormProps] = useState<CustomFormState>(initialCustomFormState)

	// PROPIEDADES DE CHECKOUT
	const [formCheckout, setFormCheckout] = useState<FormCheckout | undefined>(undefined)

	// MENU DE PERSONALIZACIÓN
	const [openCustomized, setOpenCustomized] = useState<boolean>(false)

	// REFERENCIA DE COMPONENTES
	const componentsList: MutableRefObject<BlockComponent[]> = useRef([
		extractFormComponent(formComponentsList[13]),
	])

	// REFERENCIA DE VIEWER DE COMPONENTES
	const viewerRef: RefObject<HTMLDivElement> = useRef(null)

	// REFERENCIA DE PRIMER GUARDADO
	const enableUrl: React.MutableRefObject<boolean> = useRef(true)

	// REFERENCIA DE FORMULARIO ACTUAL
	const formData: MutableRefObject<Form> = useRef({ ...initialFormData })

	// ON DRAG
	const reOrderComponents = (res: DropResult) =>
		onDragEnd(res, components, componentsList, setComponents, formData)

	// BORRAR COMPONENTE
	const deleteComp = (index: number) =>
		deleteComponent(index, components, componentsList, setComponents)

	// COPIAR COMPONENTE
	const copyComp = (index: number) =>
		copyComponent(index, components, componentsList, setComponents)

	// CAMBIAR OBLIGATORIO
	const changeRequiredComponent = (index: number, required: boolean) =>
		(componentsList.current[index].required = required)

	// EVENTO AL SUBIR ARCHIVO
	const saveSrcComponent = (index: number, src: string) => (componentsList.current[index].src = src)

	// AGREGAR COMPONENTES ESPECIALES
	const addSelfComp = (component: FormContainerProps) =>
		addSelfComponent(component, components, componentsList, setComponents, viewerRef)

	// GUARDAR DATOS DE COMPONENTES
	const saveCompProps = (index: number, component: keyof BlockComponent, val: FormInputValue) =>
		saveComponentProps(index, component, val, components, componentsList)

	// GUARDAR DESCRIPCIÓN
	const saveDescription = (description: string) => (formData.current.description = description)

	// GUARDAR FORMULARIO EN CLOUD
	const saveCurrentForm = (ctrl: boolean) =>
		saveFormOnCloud(ctrl, componentsList, formData, company, lang, enableUrl)

	// OBTENER COLORES
	const { background } = formProps
	const defColors = useMemo(() => splitBackgroundColors(background), [background])
	const theme = useMemo(() => generateTheme(defColors), [defColors])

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

	// CAMBIAR OPCIONES DE CHECKOUT
	const setCheckoutOptions = (checkoutOptions: FormCheckout) =>
		updateCheckoutOptions(formData, checkoutOptions, setFormCheckout, company?.id)

	// CAMBIAR OPCIONES DE INPUTS CON DATOS PERSONALES
	const setPersonalInputs = (personalOptions: FormPersonalData) =>
		updatePersonalInputs(formData, personalOptions, components)

	// ACTUALIZAR ID DE FORMULARIO
	const setUrl = (newUrl: string) =>
		updateUrl(newUrl, formData, company, saveCurrentForm, setFormProps, enableUrl)

	// PUBLICAR
	const onPublish = (published: boolean) => (formData.current.public = published)

	// ABRIR MENU DE PERSONALIZAR
	const handleCustomizeMenu = (open: boolean) => () => {
		setOpenCustomized(open)
		if (!open) saveCurrentForm(false)
	}

	// CARGAR DESDE CLOUD
	useCloudForm(
		formData,
		company,
		id,
		user,
		componentsList,
		setComponents,
		setFormProps,
		setFormCheckout,
		setOpenSplash,
		formTitle
	)


	return (
		<>
			<div className={Styles.container}>
				<ThemeProvider theme={theme}>
					{/* TOPBAR */}
					<FormTopbar
						onTitle={setTitle}
						url={formProps.url}
						onChangeURL={setUrl}
						onPublish={onPublish}
						onSave={saveCurrentForm}
						id={formData.current.id}
						formQR={formData.current.qr}
						checkoutOptions={formCheckout}
						public={formData.current.public}
						onAnswersConnection={saveSendMethods}
						onCustomize={handleCustomizeMenu(true)}
						onChangeCheckoutOptions={setCheckoutOptions}
						answersConnection={formData.current.answersConnection}
						defValue={formProps.title !== initialFormData.title ? formProps.title : undefined}
					/>

					{/* LISTA DRAG A DROP */}
					<DragDropContext onDragEnd={reOrderComponents}>
						<div className={Styles.editor}>
							<div className={Styles.components}>
								{/* MENU DE PERSONALIZACIÓN */}
								<div
									className={Styles.compsContent}
									style={{ left: `${openCustomized ? '-100%' : '0'}` }}>
									<ComponentList onSelfComponent={addSelfComp} />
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

							{/* VIEWER DE COMPONENTES */}
							<div
								className={Styles.viewer}
								ref={viewerRef}
								style={{
									background: formProps.background.startsWith('transparent linear-gradient')
										? formProps.background
										: `url(${formProps.background}) center center/cover no-repeat fixed`,
								}}>
								<div className={Styles.viewContent}>
									{/* HEADER */}
									<FormHeader
										banner={formProps.banner}
										formTitle={formProps.title}
										formDescription={formProps.description}
										onChangeDescription={saveDescription}
									/>

									{/* LISTA DE COMPONENTES */}
									<ComponentsViewer
										personalOptions={formData.current.includePersonalData}
										onChangePersonalOptions={setPersonalInputs}
										onRequired={changeRequiredComponent}
										onChange={saveCompProps}
										onDelete={deleteComp}
										onFile={saveSrcComponent}
										components={components}
										onCopy={copyComp}
										formId={id}
									/>
								</div>
							</div>
						</div>
					</DragDropContext>
				</ThemeProvider>
			</div>
			<div className={`${Styles.splash} ${openSplash ? '' : Styles.hideSplash}`}>
				<img src={Logo} alt='Logo' />
				<div className={Styles.splashLoad}>
					{lang.newForm.splash} <CircularProgress />
				</div>
			</div>
		</>
	)
}

export default NewFormView
