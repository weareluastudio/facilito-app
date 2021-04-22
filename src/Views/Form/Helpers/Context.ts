import { createContext, Context } from 'react'

// KEYS
interface FormContextProps extends WriteFormComponent {
	[x: string]: any
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
	onChange?: (ev: React.ChangeEvent<any>) => unknown
	onDate?: (ev: Date | null) => unknown
	onBlur?: (ev: React.FocusEvent) => unknown
	formValues?: any
	productsList: Product[]
	allowProductDropdown: boolean
	showcaseMode: boolean
	couponProducts: string[]
}

const defContext: FormContextProps = {
	id: 0,
	name: '',
	background: '',
	color: '',
	required: false,
	helper: '',
	label: '',
	productsList: [],
	allowProductDropdown: false,
	showcaseMode: false,
	couponProducts: [],
	text: '',
}

// CONTEXTO
const FormContext: Context<FormContextProps> = createContext<FormContextProps>(defContext)
export default FormContext
