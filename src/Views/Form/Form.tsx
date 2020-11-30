// REACT
import React, { useState } from 'react'

// HOOKS
import useFormSchema from 'Hooks/Form'

// ESTILOS
import Styles from './Form.module.scss'

// COMPONENTES
import FormHeader from 'Components/FormHeader/FormHeader'
import FormComponent from 'FormComponents/ClientVersion/FormComponent'

// HOOKS
import { useAnonymous, useUser } from 'Hooks/Context'

// PROPIEDADES
interface FormProps {
	id: string
	companyURL: string
}

const FormView = (props: FormProps) => {
	// USER
	const user = useUser()
	const isAnonymous = useAnonymous()

	// ESTADO
	const [formData, setFormData] = useState<Form | undefined>()

	// FETCH
	useFormSchema(props.id, props.companyURL, setFormData, user !== null || isAnonymous)

	if (formData)
		return (
			<div className={Styles.container}>
				<div className={Styles.viewContent}>
					<FormHeader
						formTitle={formData.title}
						formDescription={formData.description}
						previewMode
					/>
					<form className={Styles.form}>
						{formData.components.map((formProps: BlockComponent, key: number) => (
							<FormComponent {...formProps} key={key} />
						))}
					</form>
				</div>
			</div>
		)
	else return <></>
}

export default FormView
