// REACT
import { useEffect } from 'react'

// UTILS
import { listenerFormAnswers, readForm } from 'Utils/Forms'

// HOOK PARA USAR FORMULARIO
const useFormSchema = (
	id: string,
	companyURl: string,
	setForm: (form: Form | undefined) => any,
	enableRead?: boolean
) => {
	useEffect(() => {
		if (enableRead) readForm(companyURl, id).then(setForm)
	}, [id, companyURl, setForm, enableRead])
}
export default useFormSchema

// HOOK PARA RESPUESTAS
export const useAnswers = (id: string, data: (form: FormAnswer) => any, companyURL?: string) => {
	useEffect(() => {
		let listener: any
		if (companyURL)
			listenerFormAnswers(companyURL, id, data).then((listen) => {
				listener = listen
			})
		return () => {
			if (listener) listener()
		}
	}, [id, companyURL, data])
}
