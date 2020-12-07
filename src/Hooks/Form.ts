// REACT
import { useEffect } from 'react'

// UTILS
import { formsListener, answersListener, readFormSchema } from 'Utils/Forms'

// HOOK PARA USAR FORMULARIO
const useFormSchema = (
	id: string,
	setForm: (form: Form | undefined) => any,
	enableRead?: boolean,
	companyURl?: string
) => {
	useEffect(() => {
		if (enableRead && companyURl) readFormSchema(companyURl, id).then(setForm)
	}, [id, companyURl, setForm, enableRead])
}
export default useFormSchema

// HOOK PARA RESPUESTAS
export const useAnswers = (id: string, data: (form: FormAnswer) => any, companyURL?: string) => {
	useEffect(() => {
		let listener: any
		if (companyURL && companyURL?.length > 0)
			answersListener(companyURL, id, data).then((listen) => {
				listener = listen
			})
		return () => {
			if (listener) listener()
		}
	}, [id, companyURL, data])
}

// HOOK PARA FORMULARIOS
export const useForms = (setForms: (forms: FormInterface) => any, companyURL?: string) => {
	useEffect(() => {
		// LISTENER
		let listener: any

		// VERIFICAR EMPRESA
		if (companyURL) formsListener(companyURL, setForms).then((listen) => (listener = listen))

		// LIMPIAR LISTENER
		return () => {
			if (listener) listener()
		}
	}, [companyURL, setForms])
}
