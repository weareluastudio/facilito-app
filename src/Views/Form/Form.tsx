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
import { saveFormAnswer } from 'Utils/Forms'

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
	useFormSchema(props.id, props.companyURL, setFormData, user !== null || isAnonymous)

	// ENVIAR
	const sendForm = (data: any) => {
		// ALERTA DE INICIO
		window.Alert({
			...lang.form.sendAlert,
			type: 'window',
		})

		// PREGUNTAS
		const questions = formData?.components.map((comp: BlockComponent) =>
			comp.label.length ? comp.label : 'Pregunta sin texto'
		)
		const qObj = { texts: questions }

		// ENVIAR
		if (questions)
			saveFormAnswer(props.companyURL, props.id, qObj, data).then(() => window.location.reload())
	}

	if (formData && (formData.public || company?.url === props.companyURL))
		return (
			<div className={Styles.container}>
				<div className={Styles.viewContent}>
					<FormHeader
						formTitle={formData.title}
						formDescription={formData.description}
						company={formData.company}
						previewMode
					/>

					{/* FORMULARIO */}
					<Formik
						initialValues={getInitialValues(formData.components)}
						validationSchema={getValidation(formData.components)}
						onSubmit={sendForm}>
						{(props: FormikProps<any>) => {
							// FORM PROPS
							const { values, touched, errors, handleBlur, handleChange, isSubmitting } = props

							const componentsList = formData.components.map((cProps: BlockComponent) => {
								const id = `${cProps.name}_${cProps.id}`
								return (
									<FormComponent
										{...cProps}
										// @ts-ignore
										helper={errors[id] && touched[id] ? errors[id] : cProps.helper}
										error={errors[id] && touched[id] ? true : false}
										onChange={handleChange}
										onBlur={handleBlur}
										value={values[id]}
										key={id}
									/>
								)
							})

							return (
								<Form className={Styles.form}>
									{componentsList}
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
		)
	else return <></>
}

export default FormView
