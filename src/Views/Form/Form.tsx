// REACT
import React, { useState } from 'react'

// HOOKS
import useFormSchema from 'Hooks/Form'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import FormComponent from 'FormComponents/ClientVersion/FormComponent'
import MultipleInput from 'FormComponents/ClientVersion/MultipleInput'
import FormHeader from 'Components/FormHeader/FormHeader'
import Button from '@material-ui/core/Button'

// HOOKS
import { useAnonymous, useCompany, useStrings, useUser } from 'Hooks/Context'

// FORMIK
import { Formik, FormikProps, Form } from 'formik'

// YUP
import { getInitialValues, getValidation, reduceAnswers, reduceDates } from './ValidationSchema'

// UTILS
import { saveFormAnswer, sendAnswersToEmail, sendAnswersToWhatsapp } from 'Utils/Forms'
import { parseDate, splitBackgroundColors } from 'Utils/Tools'

// MATERIAL
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles'

// CALENDAR
import { AppointmentModel } from '@devexpress/dx-react-scheduler'
import { saveEvents } from 'Utils/Events'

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

		// ELIMINAR DATOS PERSONALES
		const filterData: any = reduceAnswers(data, dataCopy)

		// GUARDAR CITA
		let isDatesPresent: boolean = false
		const appointments = Object.keys(filterData)
			.map((formKey: string) => {
				if (formKey.startsWith('date')) {
					isDatesPresent = true
					// BUSCAR DOCUMENTO
					const component:
						| BlockComponent
						| undefined = formData?.components.find((component: BlockComponent) =>
						formKey.includes(component.id.toString())
					)

					// AGREGAR DURACIÓN
					const endDate: Date = new Date(parseDate(filterData[formKey].answer).getTime())
					const startDate: Date = new Date(endDate.getTime())
					endDate.setMinutes(endDate.getMinutes() + (component?.duration || 0))

					// CREAR EVENTO
					const appointment: AppointmentModel = {
						startDate,
						endDate,
						title: formData?.title,
						background: defColors[0],
					}

					// GUARDAR
					if (formData?.title && props.companyURL) return appointment
					else return undefined
				} else return undefined
			})
			.filter(
				(appoint: AppointmentModel | undefined) => appoint !== undefined
			) as AppointmentModel[]

		// ENVIAR
		saveFormAnswer(props.companyURL, props.id, filterData).then(async () => {
			// ALERTA DE ENVIADOS
			const successAlert = () => {
				window.Alert({
					...lang.form.success,
					type: 'window',
				})
			}

			// GUARDAR EVENTOS
			if (isDatesPresent) {
				if (formData?.title && props.companyURL)
					await saveEvents(props.companyURL, formData.id, appointments)
			}

			// ENVIAR A WHATSAPP
			if (formData?.answersConnection?.methods.includes('whatsapp'))
				await sendAnswersToWhatsapp(
					reduceDates(filterData),
					formData.company.name,
					formData.title,
					formData.answersConnection.whatsapp
				).then((text: string) => {
					window.open(`https://api.whatsapp.com/send?${text}`)
					successAlert()
				})

			// ENVIAR A EMAIL
			if (formData?.answersConnection?.methods.includes('email')) {
				await sendAnswersToEmail(
					reduceDates(filterData),
					formData.company.name,
					formData.title,
					formData.answersConnection?.email
				).then(successAlert)
			}

			// SALIR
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
