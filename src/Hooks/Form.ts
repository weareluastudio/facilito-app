// REACT
import { useEffect } from 'react'

// UTILS
import { formsListener, readFormSchema } from 'Utils/Forms'
import { answersListener } from 'Utils/Answers'

// HOOK PARA USAR FORMULARIO
const useFormSchema = (
	id: string,
	setForm: (form: Form | undefined) => unknown,
	enableRead?: boolean,
	companyID?: string
) => {
	useEffect(() => {
		if (enableRead && companyID) readFormSchema(companyID, id).then(setForm)
	}, [id, companyID, setForm, enableRead])
}
export default useFormSchema

// HOOK PARA RESPUESTAS
export const useAnswers = (id: string, data: (form: FormAnswer) => unknown, companyID?: string) => {
	useEffect(() => {
		let listener: EmptyFunction | undefined
		if (companyID && companyID?.length > 0)
			answersListener(companyID, id, data).then((listen) => {
				listener = listen
			})
		return () => {
			if (listener) listener()
		}
	}, [id, companyID, data])
}

// HOOK PARA FORMULARIOS
export const useForms = (setForms: (forms: FormInterface) => unknown, companyID?: string) => {
	useEffect(() => {
		// LISTENER
		let listener: EmptyFunction | null = null

		// VERIFICAR EMPRESA
		if (companyID) formsListener(companyID, setForms).then((listen) => (listener = listen))

		// LIMPIAR LISTENER
		return () => {
			if (listener) listener()
		}
	}, [companyID, setForms])
}
