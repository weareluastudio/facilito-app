// REACT
import React, { useState } from 'react'

// HOOKS
import { useMetaTheme } from 'Hooks/Fx'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import FormHeader from 'Components/FormHeader/FormHeader'
import FormikForm from './FormikForm'

// HOOKS
import { useAnonymous, useCompany, useStrings, useUser } from 'Hooks/Context'

// UTILS
import { generateTheme, splitBackgroundColors } from 'Utils/Tools'

// MATERIAL
import { ThemeProvider } from '@material-ui/core/styles'

// HOOKS
import { useFormSchemaLoader, useFormID, useBackground } from './Helpers/Hooks'

// TOOLS
import { sendForm } from './Helpers/Send'

// PROPIEDADES
interface FormProps {
	url: string
	companyURL: string
}

const FormView = ({ url, companyURL }: FormProps) => {
	// USER, EMPRESA Y STRINGS
	const isAnonymous = useAnonymous()
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// DATOS DEL FORMULARIO
	const [formData, setFormData] = useState<Form | undefined>()

	// BUSCAR ID DE FORMULARIO
	const [formId, setFormId] = useState<string>('')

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
						<FormikForm formData={formData} sendFormEvent={sendFormEvent} />
					</div>
				</div>
			</ThemeProvider>
		)
	else return <></>
}

export default FormView
