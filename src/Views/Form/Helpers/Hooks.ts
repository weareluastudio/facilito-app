// REACT
import { useEffect } from 'react'

// HOOKS
import { findFormByURL } from 'Utils/Forms'

// FETCH
export const useFormSchemaLoader = (
	url: string,
	setFormData: React.Dispatch<React.SetStateAction<Form | undefined>>,
	user: User | null,
	isAnonymous: boolean,
	companyID?: string
) => {
	useEffect(() => {
		if ((user !== null || isAnonymous) && companyID) findFormByURL(companyID, url).then(setFormData)
	}, [companyID, url, user, isAnonymous, setFormData])
}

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
