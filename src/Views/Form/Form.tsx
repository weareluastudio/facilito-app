// REACT
import React, { useRef, useState } from 'react'

// PAQUETES DE LENGUAJES
import Langs from 'Lang/Strings.json'

// ASSETS
import Logo from 'Assets/brand/logo.png'

// HOOKS
import { useFormSchemaLoader, useBackground, useGeoComponents } from './Helpers/Hooks'
import { useAnonymous, useCompany, useUser } from 'Hooks/Context'
import { useMetaTheme, useMetaTitle } from 'Hooks/Fx'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import CircularProgress from '@material-ui/core/CircularProgress'
import FormHeader from 'Components/FormHeader/FormHeader'
import FormikForm from './Components/FormikForm'

// UTILS
import { generateTheme, splitBackgroundColors } from 'Utils/Tools'
import { sendForm } from './Helpers/Send'

// MATERIAL
import { ThemeProvider } from '@material-ui/core/styles'

// ICONOS
import MainContext from 'Context/MainContext'
import { useBusinessLoader } from 'Hooks/Business'
import { useCompanyProducts } from 'Hooks/Products'

// PROPIEDADES
interface FormProps {
	url: string
	companyURL: string
}

const FormView = ({ url, companyURL }: FormProps) => {
	// USER
	const isAnonymous = useAnonymous()

	//EMPRESA
	const company = useCompany()

	//STRINGS
	const user = useUser()

	// DATOS DEL FORMULARIO
	const [formData, setFormData] = useState<Form | undefined>()

	// EMPRESA
	const [formCompany, setFormCompany] = useState<Business | undefined>()

	// PRODUCTOS
	const [products, setProducts] = useState<Product[]>([])

	// DRAWER DE CARRITO
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)

	// REFERENCIAS
	const geoRef: React.MutableRefObject<FormAnswerItemContainer | {}> = useRef({})

	// LENGUAJE
	const lang = formData?.lang === 'es' ? Langs.es : Langs.en

	// ABRIR O CERRAR DRAWER
	const handleDrawer = (open: boolean) => () => setOpenDrawer(open)

	// CARGAR FORMULARIO
	useFormSchemaLoader(url, setFormData, user, isAnonymous, formCompany?.id)

	// COLORES
	const defColors = splitBackgroundColors(formData?.background || '')
	useMetaTheme(defColors[0])

	// COLOR DE FONDO
	useBackground(formData)

	// LEER EMPRESA
	useBusinessLoader(companyURL, setFormCompany, company !== null || isAnonymous)

	// TITULO
	useMetaTitle(
		formData
			? `📝${formData?.title || ''} - ${formData?.company.name} | Facilito`
			: lang.general.title
	)

	// USAR PRODUCTOS
	useCompanyProducts(setProducts, formData?.components, formCompany?.id)

	// ENVIAR
	const sendFormEvent = (data: unknown) =>
		sendForm(
			data,
			lang,
			formData,
			defColors,
			formCompany?.tokens || [],
			geoRef,
			formCompany?.id,
			formData?.id
		)

	// USAR COMPONENTES DE LOCALIZACIÓN
	useGeoComponents(formData?.components || [], geoRef, lang)

	// OCULTAR
	const hiddenText: boolean = formData ? formData.public === false : false
	const loadedForm: boolean = company
		? formData !== undefined && company.url === companyURL
		: formData !== undefined

	const readyToLoad: boolean = formData !== undefined && formData?.public

	if (formData && readyToLoad && (company !== null || isAnonymous))
		return (
			<MainContext.Provider
				value={{
					darkMode: false,
					badge: formData.badge,
					setBadge: () => {},
					lang,
					langCode: formData.lang,
					setLangCode: () => {},
				}}>
				{/* TEMA PERSONALIZADO */}
				<ThemeProvider theme={generateTheme(defColors)}>
					<div className={Styles.container}>
						<div className={Styles.viewContent}>
							{/* HEADER */}
							<FormHeader
								formTitle={formData.title}
								formDescription={formData.description}
								banner={formData.banner}
								company={formData.company}
								previewMode
								clientMode
							/>

							{/* FORMULARIO */}
							<FormikForm
								formData={formData}
								sendFormEvent={sendFormEvent}
								openDrawer={openDrawer}
								handleDrawer={handleDrawer}
								products={products}
							/>
						</div>
					</div>
				</ThemeProvider>
			</MainContext.Provider>
		)
	// SPLASH SCREEN
	else
		return (
			<div className={`${Styles.splash}`}>
				<img src={Logo} alt='Logo' />
				<div className={Styles.splashLoad}>
					{hiddenText && lang.form.hiddenForm}
					{!loadedForm && lang.newForm.splash}
					{!hiddenText && <CircularProgress />}
				</div>
			</div>
		)
}

export default FormView
