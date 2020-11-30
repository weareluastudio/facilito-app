// REACT
import { useEffect } from 'react'

// UTILS
import { readForm } from 'Utils/Forms'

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
