import { createContext, Context } from 'react'

// KEYS
const defContext: FormInputProps = {
	id: 0,
	name: '',
	background: '',
	color: '',
	required: false,
	helper: '',
	label: '',
	text: '',
}

// CONTEXTO
const FormContext: Context<FormInputProps> = createContext<FormInputProps>(defContext)
export default FormContext
