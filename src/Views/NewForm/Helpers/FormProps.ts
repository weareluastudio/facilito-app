// UTILS
import saveFormSchema, { replaceFormURL } from 'Utils/Forms'
import { getQRCode } from 'Utils/Tools'

// ACTUALIZAR URL
export const updateUrl = async (
	newUrl: string,
	formData: React.MutableRefObject<Form>,
	company: Business | null,
	saveCurrentForm: (ctrl: boolean) => unknown,
	setFormProps: React.Dispatch<React.SetStateAction<CustomFormState>>,
	enableUrl: React.MutableRefObject<boolean>
) => {
	// COPIAR Y ASIGNAR
	const id: string = formData.current.id
	formData.current.url = newUrl

	// REMPLAZAR
	if (company?.id) {
		// HABILITAR CAMBIO DE URL
		enableUrl.current = true
		delete formData.current.fclt

		// REMPLAZAR
		await replaceFormURL(company.id, id, newUrl)
		// CREAR QR NUEVO
		const qrUrl = await getQRCode(`${window.location.origin}/f/${company?.url}/${newUrl}`)
		formData.current.qr = qrUrl

		// GUARDAR
		await saveCurrentForm(false)

		// ACTUALIZAR
		setFormProps((prevProps: CustomFormState) => ({ ...prevProps, url: newUrl }))
	}
}

// ACTUALIZAR INPUTS OBLIGATORIOS
export const updatePersonalInputs = (
	formData: React.MutableRefObject<Form>,
	personalOptions: FormPersonalData,
	components: FormContainerProps[]
) => {
	formData.current.includePersonalData = personalOptions

	// BUSCAR COMPONENTE DE CALENDARIO ( CORREO OBLIGATORIO )
	components.forEach((component: FormContainerProps) => {
		if (component.name.startsWith('date')) formData.current.includePersonalData.email = true
	})
}

// ACTUALIZAR INPUTS DE CHECKOUT
export const updateCheckoutOptions = (
	formData: React.MutableRefObject<Form>,
	checkoutOptions: FormCheckout,
	setCheckoutOptions: React.Dispatch<React.SetStateAction<FormCheckout | undefined>>,
	companyID?: string
) => {
	// ASIGNAR PROPS
	formData.current.checkout = checkoutOptions
	formData.current.checkout.noEmptyCart = true

	// GUARDAR Y ACTUALIZAR
	if (companyID)
		saveFormSchema(companyID, { checkout: checkoutOptions, id: formData.current.id }).then(() =>
			setCheckoutOptions(checkoutOptions)
		)
}
