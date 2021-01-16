// REACT
import { useEffect } from 'react'

// UTILS
import { readFormSchema } from 'Utils/Forms'
import { getQRCode } from 'Utils/Tools'
import { bitlyListener } from 'Utils/Urls'

// HOOK DE LEER DATOS DE FORMULARIO
export const useCloudForm = (
	formData: React.MutableRefObject<Form>,
	company: Business | null,
	id: string,
	user: User | null,
	componentsList: React.MutableRefObject<BlockComponent[]>,
	setComponents: React.Dispatch<React.SetStateAction<FormContainerProps[]>>,
	setFormProps: React.Dispatch<React.SetStateAction<CustomFormState>>,
	setOpenSplash: React.Dispatch<React.SetStateAction<boolean>>,
	formTitle?: string
) => {
	// GUARDAR EN CLOUD
	useEffect(() => {
		// ASIGNAR DATOS NORMALES
		formData.current.id = id
		formData.current.url = id

		if (formTitle) formData.current.title = formTitle
		formData.current.badge = company?.badge || 'Q'
		formData.current.lang = company?.lang || 'es'
		formData.current.company = {
			name: company?.name || '',
			picture: company?.picture || null,
			user: user?.email || '',
		}

		// CREAR
		const setQRCode = () =>
			getQRCode(`${window.location.origin}/f/${company?.url}/${formData.current.url}`).then(
				(url: string) => (formData.current.qr = url)
			)

		// LEER FORMULARIO
		if (company?.id)
			readFormSchema(company?.id, formData.current.id).then((form: Form | undefined) => {
				if (form) {
					// GUARDAR EN REFERENCIAS
					formData.current = form
					componentsList.current = form.components
					formData.current.company = {
						name: company?.name || '',
						picture: company?.picture || null,
						user: user?.email || '',
					}
					formData.current.badge = company?.badge || 'Q'
					formData.current.lang = company?.lang || 'es'

					// CREAR CÓDIGO QR
					if (!form.qr.length) setQRCode()

					// ACTUALIZAR ESTADOS
					setComponents(form.components)
					setFormProps({
						title: form.title,
						description: form.description,
						background: form.background,
						banner: form.banner,
					})
					setOpenSplash(false)
				} else {
					setQRCode().then(() => {
						setFormProps({
							title: formData.current.title,
							description: formData.current.description,
							background: formData.current.background,
							banner: formData.current.banner,
						})
						setOpenSplash(false)
					})
				}
			})
	}, [
		company,
		id,
		user,
		formTitle,
		componentsList,
		setComponents,
		setFormProps,
		formData,
		setOpenSplash,
	])
}

// CAMBIOS EN URLS
export const useBitly = (
	setBitlyLink: React.Dispatch<React.SetStateAction<string | undefined>>,
	formData: React.MutableRefObject<Form>,
	companyID?: string,
	formID?: string
) => {
	useEffect(() => {
		// LISTENER
		let listener: (() => void) | undefined = undefined
		if (formData.current.id.length)
			bitlyListener(
				(bitlyData: FormUrl | undefined) => {
					if (bitlyData?.shortUrl) {
						// ACTUALIZAR
						formData.current.bitly = bitlyData.shortUrl
						setBitlyLink(bitlyData?.shortUrl)
					}
				},
				companyID,
				formID
			).then((listen) => (listener = listen))

		// LIMPIAR
		return () => {
			if (listener) listener()
		}
	}, [companyID, formData, formID, setBitlyLink])
}
