// REACT
import React, { ChangeEvent } from 'react'

// ESTILOS
import Styles from './FormHeader.module.scss'

// ICONS
import Business from '@material-ui/icons/Business'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// PROPS
interface FormHeaderProps {
	onChangeDescription: (text: string) => any
	formDescription?: string
	formTitle?: string
}

const FormHeader: React.FC<FormHeaderProps> = (props: FormHeaderProps) => {
	// EMPRESA
	const company = useCompany()

	// STRINGS
	const lang = useStrings()

	// ENVIAR DESCRIPCIÓN
	const sendDescription = (ev: ChangeEvent) => {
		// INPUT
		const inp = ev.target as HTMLInputElement
		const val: string = inp.value.trim()

		// ENVIAR
		props.onChangeDescription(val)
	}

	return (
		<div className={Styles.container}>
			{company?.picture ? <img src={company?.picture} alt='Company Pic' /> : <Business />}
			<h1>{company?.name}</h1>
			<h2>{props.formTitle || lang.newForm.title}</h2>
			<textarea
				defaultValue={props.formDescription}
				rows={3}
				id='description'
				placeholder={lang.newForm.description}
				onChange={sendDescription}
			/>
		</div>
	)
}

export default FormHeader
