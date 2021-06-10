// REACT
import React, { useRef, useState } from 'react'

// PAQUETES DE LENGUAJES
import Langs from 'Lang/Strings.json'

// HOOKS
import {
	useFormSchemaLoader,
	useBackground,
	useGeoComponents,
	usePublicAlert,
	useCouponProducts,
} from './Helpers/Hooks'
import { useAnonymous, useCompany, useUser } from 'Hooks/Context'
import { useMetaTheme, useMetaTitle } from 'Hooks/Fx'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import FormHeader from 'Components/FormHeader/FormHeader'
import FormikForm from './Components/FormikForm'
import Splash from 'Components/Splash/Splash'

// UTILS
import { generateTheme, splitBackgroundColors } from 'Utils/Tools'
import { sendForm } from './Helpers/Send'

// MATERIAL
import { ThemeProvider } from '@material-ui/core/styles'

// CONTEXTO
import MainContext from 'Context/MainContext'

// HOOKS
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
	const [formData, setFormData] = useState<[string | undefined, Form | undefined]>([
		undefined,
		undefined,
	])

	// EMPRESA
	const [formCompany, setFormCompany] = useState<Business | undefined>()

	// PRODUCTOS
	const [products, setProducts] = useState<Product[]>([])

	// PRODUCTOS CON CUPÓN
	const [couponProducts, setCouponProducts] = useState<string[]>([])

	// DRAWER DE CARRITO
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)

	// REFERENCIAS
	const geoRef: React.MutableRefObject<FormAnswerItemContainer | {}> = useRef({})

	// LENGUAJE
	const lang = formData[1] ? (formData[1].lang === 'es' ? Langs.es : Langs.en) : Langs.es

	// COLORES POR DEFECTO
	const defColors = splitBackgroundColors(formData[1] ? formData[1].background : '')

	// ES UN FORMULARIO PUBLICO
	const isPublicForm: boolean = formData[1]?.public || false

	// FORMULARIO CARGADO
	const formLoaded: boolean = formData[0] !== undefined && formData[1] !== undefined

	// ESTA LISTO PARA MOSTRAR
	const readyToLoad: boolean = formLoaded && isPublicForm && (company !== null || isAnonymous)

	// ABRIR O CERRAR DRAWER
	const handleDrawer = (open: boolean) => () => setOpenDrawer(open)

	// CARGAR FORMULARIO
	useFormSchemaLoader(companyURL, url, setFormData, user, isAnonymous)

	// COLORES
	useMetaTheme(defColors[0])

	// COLOR DE FONDO
	useBackground(formData[1])

	// LEER EMPRESA
	useBusinessLoader(companyURL, setFormCompany, company !== null || isAnonymous)

	// TITULO
	useMetaTitle(
		formData
			? `📝${formData[1]?.title || ''} - ${formCompany?.name} | Facilito`
			: lang.general.title
	)

	// USAR PRODUCTOS
	useCompanyProducts(setProducts, formData[1]?.components, formCompany?.id)

	// USAR PRODUCTOS CON CUPONES
	useCouponProducts(formData[1]?.components || null, setCouponProducts)

	// USAR COMPONENTES DE LOCALIZACIÓN
	useGeoComponents(formData[1]?.components || [], geoRef, lang)

	// ALERTA DE QUE NO ES PUBLICO
	usePublicAlert(formLoaded, isPublicForm, company, companyURL, lang, isAnonymous)

	// ENVIAR
	const sendFormEvent = (data: unknown, reset: () => unknown) =>
		sendForm(
			reset,
			data,
			lang,
			formData[1],
			formCompany,
			defColors,
			formCompany?.tokens || [],
			geoRef,
			formCompany?.id,
			formData[1]?.id,
			url,
			companyURL
		)

	return (
		<>
			<Splash hide={readyToLoad} />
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
									formDescription={formData[1].description}
									formTitle={formData[1].title}
									banner={formData[1].banner}
									company={formCompany}
									previewMode
									clientMode
								/>

								{/* FORMULARIO */}
								<FormikForm
									couponProducts={couponProducts}
									sendFormEvent={sendFormEvent}
									handleDrawer={handleDrawer}
									companyPermissions={formCompany?.permissions}
									openDrawer={openDrawer}
									formData={formData[1]}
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
