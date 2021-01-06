// REACT
import React, { useState } from 'react'

// PAQUETES DE LENGUAJES
import Langs from 'Lang/Strings.json'

// HOOKS
import { useFormSchemaLoader, useFormID, useBackground } from './Helpers/Hooks'
import { useAnonymous, useCompany, useUser } from 'Hooks/Context'
import { useMetaTheme } from 'Hooks/Fx'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import FormHeader from 'Components/FormHeader/FormHeader'
import FormikForm from './FormikForm'

// UTILS
import { generateTheme, splitBackgroundColors } from 'Utils/Tools'
import { sendForm } from './Helpers/Send'

// MATERIAL
import IconButton from '@material-ui/core/IconButton/IconButton'
import { ThemeProvider } from '@material-ui/core/styles'
import Badge from '@material-ui/core/Badge'

// ICONOS
import ShoppingCart from '@material-ui/icons/ShoppingCart'
import MainContext from 'Context/MainContext'

// PROPIEDADES
interface FormProps {
	url: string
	companyURL: string
}

const FormView = ({ url, companyURL }: FormProps) => {
	// USER, EMPRESA Y STRINGS
	const isAnonymous = useAnonymous()
	const company = useCompany()
	const user = useUser()

	// DATOS DEL FORMULARIO
	const [formData, setFormData] = useState<Form | undefined>()

	// DRAWER DE CARRITO
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)

	// BUSCAR ID DE FORMULARIO
	const [formId, setFormId] = useState<string>('')

	// LENGUAJE
	const lang = formData?.lang === 'es' ? Langs.es : Langs.en

	// ABRIR O CERRAR DRAWER
	const handleDrawer = (open: boolean) => () => setOpenDrawer(open)

	// CARGAR FORMULARIO
	useFormSchemaLoader(formId, setFormData, companyURL, user, isAnonymous)

	// BUSCAR ID
	useFormID(url, setFormId, companyURL, user, isAnonymous)

	// COLORES
	const defColors = splitBackgroundColors(formData?.background || '')
	useMetaTheme(defColors[0])

	// ENVIAR
	const sendFormEvent = (data: any) => sendForm(data, lang, formData, defColors, companyURL, formId)

	// COLOR DE FONDO
	useBackground(formData)

	if (formData && (formData.public || company?.url === companyURL))
		return (
			<MainContext.Provider value={{ darkMode: false, lang, langCode: formData.lang }}>
				<ThemeProvider theme={generateTheme(defColors)}>
					<div className={Styles.container}>
						{/* SHOPPING CART */}
						{formData.components.some((component: BlockComponent) =>
							component.name.startsWith('product')
						) && (
							<Badge color='secondary' overlap='circle' className={Styles.shoppingBadge}>
								<IconButton
									onClick={handleDrawer(true)}
									className={Styles.shoppingButton}
									style={{ backgroundColor: defColors[0] }}>
									<ShoppingCart />
								</IconButton>
							</Badge>
						)}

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
							/>
						</div>
					</div>
				</ThemeProvider>
			</MainContext.Provider>
		)
	else return <></>
}

export default FormView
