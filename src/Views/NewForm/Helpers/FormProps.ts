// UTILS
import { replaceFormID } from 'Utils/Forms'
import { getQRCode } from 'Utils/Tools'

// ACTUALIZAR URL
export const updateUrl = async (
	newUrl: string,
	formData: React.MutableRefObject<Form>,
	company: Business | null,
	saveCurrentForm: (ctrl: boolean) => any,
	setFormProps: React.Dispatch<React.SetStateAction<CustomFormState>>,
	formProps: CustomFormState
) => {
	// COPIAR Y ASIGNAR
	const id: string = formData.current.id
	formData.current.url = newUrl

	// REMPLAZARn
	if (company?.url) {
		// REMPLAZAR
		await replaceFormID(company.url, id, newUrl)
		// CREAR QR NUEVO
		const qrUrl = await getQRCode(
			`${window.location.origin}/f/${company?.url}/${formData.current.url}`
		)
		formData.current.qr = qrUrl

		// GUARDAR
		await saveCurrentForm(false)

		// ACTUALIZAR
		setFormProps(formProps)
	}
}
