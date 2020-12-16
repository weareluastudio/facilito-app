// REACT
import React, { useState } from 'react'

// HOOKS
import useFormSchema from 'Hooks/Form'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import FormComponent from 'FormComponents/ClientVersion/FormComponent'
import FormHeader from 'Components/FormHeader/FormHeader'
import Button from '@material-ui/core/Button'

// HOOKS
import { useAnonymous, useCompany, useStrings, useUser } from 'Hooks/Context'

// FORMIK
import { Formik, FormikProps, Form } from 'formik'

// YUP
import { getInitialValues, getValidation } from './ValidationSchema'

// UTILS
import { saveFormAnswer, sendAnswersToWhatsapp } from 'Utils/Forms'
import MultipleInput from 'FormComponents/ClientVersion/MultipleInput'
import { parseDate, splitBackgroundColors } from 'Utils/Tools'
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles'

// PROPIEDADES
interface FormProps {
	id: string
	companyURL: string
}

const FormView = (props: FormProps) => {
	// USER
	const isAnonymous = useAnonymous()
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// ESTADO
	const [formData, setFormData] = useState<Form | undefined>()

	// FETCH
	useFormSchema(props.id, setFormData, user !== null || isAnonymous, props.companyURL)

	// COLORES
	const defColors = splitBackgroundColors(formData?.background || '')

	// ENVIAR
	const sendForm = (data: any) => {
		// ALERTA DE INICIO
		window.Alert({
			...lang.form.sendAlert,
			type: 'window',
		})

		// ENVIAR
		const dataCopy = { ...data }
		const dataIDS: string[] = Object.keys(data)
		dataIDS.forEach((id: string) => {
			// BUSCAR PREGUNTA
			const compQuest:
				| BlockComponent
				| undefined = formData?.components.find((component: BlockComponent) =>
				id.includes(component.id.toString())
			)

			// CREAR OBJETO
			dataCopy[id] = {
				answer: data[id],
				quest: compQuest?.label || '',
			}
		})
		const filterData: any = {
			...dataCopy,
			personal_name_0: {
				quest: 'Nombre completo',
				answer: data.personal_name_0,
			},
			personal_email_0: data.personal_email_0
				? {
						quest: 'Correo electrónico',
						answer: data.personal_email_0,
				  }
				: undefined,
			personal_phone_0: data.personal_email_0
				? {
						quest: 'Número de teléfono',
						answer: data.personal_phone_0,
				  }
				: undefined,
			personal_address_0: data.personal_address_0
				? {
						quest: 'Dirección exacta',
						answer: data.personal_address_0,
				  }
				: undefined,
			personal_instructions_0: data.personal_instructions_0
				? {
						quest: 'Observaciones',
						answer: data.personal_instructions_0,
				  }
				: undefined,
		}

		// ELIMINAR DATOS PERSONALES
		Object.keys(filterData).forEach((key: string) => {
			if (filterData[key] === undefined) delete filterData[key]
			if (key.startsWith('multiple')) delete filterData[key]
			if (key.startsWith('date'))
				filterData[key].answer = `El ${parseDate(filterData[key].answer).toLocaleDateString(
					'en-GB'
				)} a las ${parseDate(filterData[key].answer).toLocaleTimeString('en-US')}`
		})

		// ENVIAR
		saveFormAnswer(props.companyURL, props.id, filterData).then(() => {
			// ALERTA DE ENVIADOS
			const successAlert = () => {
				window.Alert({
					...lang.form.success,
					type: 'window',
				})
			}

			// ENVIAR A WHATSAPP
			if (formData?.answersConnection?.methods.includes('whatsapp'))
				sendAnswersToWhatsapp(
					filterData,
					formData.company.name,
					formData.title,
					formData.answersConnection.whatsapp
				).then((text: string) => {
					window.open(`https://api.whatsapp.com/send?${text}`)
					successAlert()
				})
			else successAlert()
		})
	}

	if (formData && (formData.public || company?.url === props.companyURL))
		return (
			<ThemeProvider
				theme={createMuiTheme({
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
				})}>
				<div
					className={Styles.container}
					style={{
						background: formData.background.startsWith('transparent linear-gradient')
							? formData.background
							: `url(${formData.background}) center center/cover no-repeat fixed`,
					}}>
					<div className={Styles.viewContent}>
						<FormHeader
							formTitle={formData.title}
							formDescription={formData.description}
							company={formData.company}
							previewMode
						/>

						{/* FORMULARIO */}
						<Formik
							initialValues={getInitialValues(formData.components, formData.includePersonalData)}
							validationSchema={getValidation(formData.components, formData.includePersonalData)}
							onSubmit={sendForm}>
							{(props: FormikProps<any>) => {
								// FORM PROPS
								const {
									values,
									touched,
									errors,
									handleBlur,
									handleChange,
									isSubmitting,
									setFieldValue,
								} = props

								const componentsList = formData.components.map((cProps: BlockComponent) => {
									const id = `${cProps.name}_${cProps.id}`

									if (cProps.name !== 'multiple')
										return (
											<FormComponent
												{...cProps}
												// @ts-ignore
												helper={errors[id] && touched[id] ? errors[id] : cProps.helper}
												error={errors[id] && touched[id] ? true : false}
												setFieldValue={setFieldValue}
												onChange={handleChange}
												onBlur={handleBlur}
												value={values[id]}
												key={id}
											/>
										)
									else
										return (
											<MultipleInput
												personalOptions={formData.includePersonalData}
												errors={errors}
												values={values}
												touches={touched}
												onChange={handleChange}
												onBlur={handleBlur}
												key={id}
											/>
										)
								})

								return (
									<Form className={Styles.form}>
										<div>{componentsList}</div>
										<Button
											type='submit'
											variant='contained'
											color='primary'
											disabled={isSubmitting}
											className={Styles.submit}>
											{lang.form.submit}
										</Button>
									</Form>
								)
							}}
						</Formik>
					</div>
				</div>
			</ThemeProvider>
		)
	else return <></>
}

export default FormView
