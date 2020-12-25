// REACT
import React, { useEffect, useState } from 'react'

// HOOKS
import { useMetaTheme } from 'Hooks/Fx'
import useFormSchema from 'Hooks/Form'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import FormComponent from 'FormComponents/ClientVersion/FormComponent'
import MultipleInput from 'FormComponents/ClientVersion/MultipleInput'
import TreeView from '@material-ui/lab/TreeView/TreeView'
import TreeItem from '@material-ui/lab/TreeItem/TreeItem'
import FormHeader from 'Components/FormHeader/FormHeader'
import Button from '@material-ui/core/Button'

// HOOKS
import { useAnonymous, useCompany, useStrings, useUser } from 'Hooks/Context'

// FORMIK
import { Formik, FormikProps, Form } from 'formik'

// YUP
import { getInitialValues, getValidation, reduceAnswers, reduceDates } from './ValidationSchema'

// UTILS
import {
	findFormIdByURL,
	saveFormAnswer,
	sendAnswersToEmail,
	sendAnswersToWhatsapp,
} from 'Utils/Forms'
import { parseDate, splitBackgroundColors } from 'Utils/Tools'

// MATERIAL
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles'

// CALENDAR
import { saveEvents } from 'Utils/Events'

// ICONOS
import ChevronRight from '@material-ui/icons/ChevronRight'
import ExpandMore from '@material-ui/icons/ExpandMore'

// PROPIEDADES
interface FormProps {
	url: string
	companyURL: string
}

const FormView = ({ url, companyURL }: FormProps) => {
	// USER
	const isAnonymous = useAnonymous()
	const company = useCompany()
	const lang = useStrings()
	const user = useUser()

	// ESTADO
	const [formData, setFormData] = useState<Form | undefined>()
	const [formId, setFormId] = useState<string>('j')

	// FETCH
	useFormSchema(
		formId,
		setFormData,
		formId.length > 0 && (user !== null || isAnonymous),
		companyURL
	)

	// BUSCAR ID
	useEffect(() => {
		if (user !== null || isAnonymous) findFormIdByURL(companyURL, url).then(setFormId)
	}, [companyURL, url, user, isAnonymous])

	// COLORES
	const defColors = splitBackgroundColors(formData?.background || '')
	useMetaTheme(defColors[0])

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

			// RESUMEN DE PRODUCTOS
			const productsSummary: string = id.startsWith('summary') ? '💰 Total de ' : ''

			// CREAR OBJETO
			dataCopy[id] = {
				answer: id.startsWith('summary') ? 'Q ' + data[id] : data[id],
				quest: compQuest ? productsSummary + compQuest?.label : '',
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
					const appointment: CustomAppointment = {
						startDate,
						endDate,
						title: formData?.title || 'Formulario sin titulo',
						background: defColors[0],
						id: formData?.id || '',
						name: filterData.personal_name_0.answer,
					}

					// GUARDAR
					if (formData?.title && companyURL) return appointment
					else return undefined
				} else return undefined
			})
			.filter(
				(appoint: CustomAppointment | undefined) => appoint !== undefined
			) as CustomAppointment[]

		// ENVIAR
		saveFormAnswer(companyURL, formId, reduceDates(filterData)).then(async () => {
			// ALERTA DE ENVIADOS
			const successAlert = () => {
				window.Alert({
					...lang.form.success,
					type: 'window',
				})
			}

			// GUARDAR EVENTOS
			if (isDatesPresent) {
				if (formData?.title && companyURL) await saveEvents(companyURL, formId, appointments)
			}

			// ENVIAR A WHATSAPP
			if (formData?.answersConnection?.methods.includes('whatsapp'))
				await sendAnswersToWhatsapp(
					filterData,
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
					filterData,
					formData.company.name,
					formData.title,
					[
						formData.answersConnection?.email,
						filterData.personal_email_0 ? filterData.personal_email_0.answer : undefined,
					].filter(Boolean)
				).then(successAlert)
			}

			// SALIR
			else successAlert()
		})
	}

	// COLOR DE FONDO
	useEffect(() => {
		document.body.style.background = formData?.background.startsWith('transparent linear-gradient')
			? formData.background
			: `url(${formData?.background}) center center/cover no-repeat fixed`
		document.body.style.backgroundAttachment = 'fixed'
	}, [formData])

	if (formData && (formData.public || company?.url === companyURL))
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
				<div className={Styles.container}>
					<div className={Styles.viewContent}>
						<FormHeader
							formTitle={formData.title}
							formDescription={formData.description}
							banner={formData.banner}
							company={formData.company}
							previewMode
							clientMode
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

								// CALCULAR PRECIO TOTAL
								const totalPrice: number = Object.keys(values)
									.map((resp: string) => {
										if (resp.startsWith('summary')) return values[resp]
										else return 0
									})
									.reduce((price: number, nextPrice: number) => price + nextPrice)

								// RECORRER COMPONENTES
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
										<div>
											{componentsList}
											{totalPrice > 0 && (
												<div className={Styles.jagged}>
													<h2>{lang.form.summary.title}</h2>
													{Object.keys(values).map((resp: string, key: number) => {
														if (resp.startsWith('summary')) {
															// BUSCAR SLIDER
															const slider:
																| BlockComponent
																| undefined = formData.components.find(
																(component: BlockComponent) =>
																	resp.includes(`${component.name}_${component.id}`)
															)

															return (
																<TreeView
																	key={`summary_${slider?.id}_${key}`}
																	defaultCollapseIcon={<ExpandMore />}
																	defaultExpandIcon={<ChevronRight />}>
																	<TreeItem
																		nodeId={`total_${slider?.id}_${key}`}
																		label={
																			<div className={Styles.summaryLabel}>
																				<strong>{`Total de ${slider?.label}`}</strong>
																				<span>Q{values[resp]}</span>
																			</div>
																		}>
																		{values[`${slider?.name}_${slider?.id}`].map(
																			(label: (string | number)[], index: number) => (
																				<TreeItem
																					key={`${slider?.id}_${index}`}
																					nodeId={`${slider?.id}_${index}`}
																					label={
																						<div className={Styles.summaryLabel}>
																							<span>{label[0]}</span>
																							<span>Q{label[1]}</span>
																						</div>
																					}>
																					{values[`extras_${slider?.name}_${slider?.id}`] &&
																						values[`extras_${slider?.name}_${slider?.id}`][index] &&
																						values[`extras_${slider?.name}_${slider?.id}`][
																							index
																						].map(
																							(extra: Extra | undefined, extraInd: number) =>
																								extra && (
																									<TreeItem
																										key={`extra_${slider?.id}_${index}_${extraInd}`}
																										nodeId={`extra_${slider?.id}_${index}_${extraInd}`}
																										label={
																											<div className={Styles.summaryLabel}>
																												<span>{extra.title}</span>
																												<span>Q{extra.price}</span>
																											</div>
																										}
																									/>
																								)
																						)}
																				</TreeItem>
																			)
																		)}
																	</TreeItem>
																</TreeView>
															)
														} else return null
													})}
													<h2 className={Styles.totalPrice}>
														<span>{lang.form.summary.total}</span> <span>Q{totalPrice}</span>
													</h2>
												</div>
											)}
										</div>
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
