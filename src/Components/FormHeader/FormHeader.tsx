// REACT
import React from 'react'

// ESTILOS
import Styles from './FormHeader.module.scss'

// ICONS
import Business from '@material-ui/icons/Business'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// PROPS
interface FormHeaderProps {
	formTitle: string
}

const FormHeader: React.FC<FormHeaderProps> = (props: FormHeaderProps) => {
	// EMPRESA
	const company = useCompany()

	// STRINGS
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			{company?.picture ? <img src={company?.picture} alt='Company Pic' /> : <Business />}
			<h1>{company?.name}</h1>
			<h2>{props.formTitle || lang.newForm.title}</h2>
			<textarea rows={3} id='description' placeholder={lang.newForm.description} />
		</div>
	)
}

export default FormHeader
