// REACT
import React, { useEffect, useRef, useState } from 'react'

// PAQUETES DE LENGUAJES
import Langs from 'Lang/Strings.json'

// ASSETS
//import Logo from 'Assets/brand/logo.png'

// HOOKS
import { useFormSchemaLoader, useBackground, useGeoComponents } from './Helpers/Hooks'
import { useAnonymous, useCompany, useUser } from 'Hooks/Context'
import { useMetaTheme, useMetaTitle } from 'Hooks/Fx'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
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
import Splash from 'Components/Splash/Splash'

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
	const [formData, setFormData] = useState<[string | undefined, Form | undefined]>([
		undefined,
		undefined,
	])

	// EMPRESA
	const [formCompany, setFormCompany] = useState<Business | undefined>()

	// PRODUCTOS
	const [products, setProducts] = useState<Product[]>([])

	// DRAWER DE CARRITO
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)

	// REFERENCIAS
	const geoRef: React.MutableRefObject<FormAnswerItemContainer | {}> = useRef({})

	// LENGUAJE
	const lang = formData[1] ? (formData[1].lang === 'es' ? Langs.es : Langs.en) : Langs.es

	// ABRIR O CERRAR DRAWER
	const handleDrawer = (open: boolean) => () => setOpenDrawer(open)

	// CARGAR FORMULARIO
	useFormSchemaLoader(companyURL, url, setFormData, user, isAnonymous)

	// COLORES
	const defColors = splitBackgroundColors(formData[1] ? formData[1].background : '')
	useMetaTheme(defColors[0])

	// COLOR DE FONDO
	useBackground(formData[1])

	// LEER EMPRESA
	useBusinessLoader(companyURL, setFormCompany, company !== null || isAnonymous)

	// TITULO
	useMetaTitle(
		formData
			? `📝${formData[1]?.title || ''} - ${formData[1]?.company.name} | Facilito`
			: lang.general.title
	)

	// USAR PRODUCTOS
	useCompanyProducts(setProducts, formData[1]?.components, formCompany?.id)

	// ENVIAR
	const sendFormEvent = (data: unknown) =>
		sendForm(
			data,
			lang,
			formData[1],
			defColors,
			formCompany?.tokens || [],
			geoRef,
			formCompany?.id,
			formData[1]?.id
		)

	// USAR COMPONENTES DE LOCALIZACIÓN
	useGeoComponents(formData[1]?.components || [], geoRef, lang)

	// HOOK PARA CARD
	useEffect(() => {
		// AGREGAR SCRIPT
		const script = document.createElement('script')
		script.src = 'https://sealserver.trustwave.com/seal.js?code=365396c865934bcf9a407d844e339ed1'
		document.body.appendChild(script)

		// REMOVER SCRIPT
		return () => {
			try {
				document.body.removeChild(script)
			} catch {}
		}
	}, [])

	// CARGAR FORMULARIO
	const isPublicForm: boolean = formData[1]?.public || false
	const formLoaded: boolean = formData !== undefined
	const readyToLoad: boolean = formLoaded && isPublicForm && (company !== null || isAnonymous)

	useEffect(() => {
		// ALERTA DE QUE NO ES PUBLICO
		if (formLoaded && !isPublicForm) {
			if (company) {
				if (company?.url === companyURL)
					window.Alert({ ...lang.form.private, type: 'confirm', cancelBtn: <></> })
				else window.Alert({ ...lang.form.public, fixed: true, type: 'window' })
			} else if (isAnonymous) window.Alert({ ...lang.form.public, fixed: true, type: 'window' })
		}
	}, [
		formLoaded,
		isPublicForm,
		lang.form.public,
		companyURL,
		company,
		lang.form.private,
		isAnonymous,
	])

	return (
		<>
			<Splash />
			{formData[1] && (readyToLoad || company?.url === companyURL) && (
				<MainContext.Provider
					value={{
						darkMode: false,
						badge: formData[1].badge,
						setBadge: () => {},
						lang,
						langCode: formData[1].lang,
						setLangCode: () => {},
					}}>
					{/* TEMA PERSONALIZADO */}
					<ThemeProvider theme={generateTheme(defColors)}>
						<div className={Styles.container}>
							<div className={Styles.viewContent}>
								{/* HEADER */}
								<FormHeader
									formTitle={formData[1].title}
									formDescription={formData[1].description}
									banner={formData[1].banner}
									company={formData[1].company}
									previewMode
									clientMode
								/>

								{/* FORMULARIO */}
								<FormikForm
									formData={formData[1]}
									sendFormEvent={sendFormEvent}
									openDrawer={openDrawer}
									handleDrawer={handleDrawer}
									products={products}
								/>
							</div>
						</div>
					</ThemeProvider>
				</MainContext.Provider>
			)}
		</>
	)
}

export default FormView
