// REACT
import { useEffect } from 'react'

// UTILS
import { formsListener, readFormRealTimeByURL, readFormSchema } from 'Utils/Forms'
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

export const useFormListenerByURL = (
	companyURL: string,
	formURL: string,
	res: React.Dispatch<React.SetStateAction<[Form | null, string]>>
) => {
	useEffect(() => {
		let listener: () => void = () => {}
		;(async () => {
			listener = await readFormRealTimeByURL(companyURL, formURL, res)
		})()

		return listener
	}, [companyURL, formURL, res])
}

// LEER UNA RESPUESTA EN TIEMPO REAL
export const useAnswersIndex = (
	state: React.Dispatch<React.SetStateAction<[number, { nombre: string; total: string }]>>,
	index: number,
	id?: string,
	companyID?: string
) => {
	useEffect(() => {
		if (index >= 0 && id && id.length > 0) {
			let listener: EmptyFunction | undefined
			if (companyID && companyID?.length > 0) {
				const data = (formAnswer: FormAnswer) => {
					state([
						formAnswer.states[index],
						{
							nombre: formAnswer.data[index].personal_name_0.answer.toString(),
							total: formAnswer.data[index].total.answer.toString(),
						},
					])
				}

				answersListener(companyID, id, data).then((listen) => {
					listener = listen
				})
			}

			return () => {
				if (listener) listener()
			}
		}
	}, [id, companyID, state, index])
}
