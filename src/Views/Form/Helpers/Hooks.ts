// REACT
import { useEffect } from 'react'

// HOOKS
import useFormSchema from 'Hooks/Form'
import { findFormIdByURL } from 'Utils/Forms'

// FETCH
export const useFormSchemaLoader = (
	formId: string,
	setFormData: React.Dispatch<React.SetStateAction<Form | undefined>>,
	companyURL: string,
	user: User | null,
	isAnonymous: boolean
) =>
	useFormSchema(
		formId,
		setFormData,
		formId.length > 0 && (user !== null || isAnonymous),
		companyURL
	)

// BUSCAR ID
export const useFormID = (
	url: string,
	setFormId: React.Dispatch<React.SetStateAction<string>>,
	companyURL: string,
	user: User | null,
	isAnonymous: boolean
) =>
	useEffect(() => {
		if (user !== null || isAnonymous) findFormIdByURL(companyURL, url).then(setFormId)
	}, [companyURL, url, user, isAnonymous, setFormId])

// COLOR DE FONDO
export const useBackground = (formData: Form | undefined) => {
	// COLOR DE FONDO
	useEffect(() => {
		document.body.style.background = formData?.background.startsWith('transparent linear-gradient')
			? formData.background
			: `url(${formData?.background}) center center/cover no-repeat fixed`
		document.body.style.backgroundAttachment = 'fixed'
	}, [formData])
}
