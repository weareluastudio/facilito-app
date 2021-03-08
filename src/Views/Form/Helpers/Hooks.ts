// REACT
import { En } from 'Env/Strings'
import { useEffect } from 'react'

// HOOKS
import { findFormByURL } from 'Utils/Forms'
import { setGeoRefs } from './Tools'

// FETCH
export const useFormSchemaLoader = (
	companyUrl: string,
	url: string,
	setFormData: React.Dispatch<React.SetStateAction<[string | undefined, Form | undefined]>>,
	user: User | null,
	isAnonymous: boolean
) => {
	useEffect(() => {
		if (user !== null || isAnonymous) findFormByURL(companyUrl, url).then(setFormData)
	}, [url, user, isAnonymous, setFormData, companyUrl])
}

// COLOR DE FONDO
export const useBackground = (formData: Form | undefined) => {
	// COLOR DE FONDO
	useEffect(() => {
		document.body.style.background = formData?.background.startsWith('transparent linear-gradient')
			? formData.background
			: `url(${formData?.background}) center center/cover no-repeat fixed`
		document.body.style.backgroundAttachment = 'fixed'
		document.body.style.backgroundSize = 'cover'
	}, [formData])
}

// USAR LOCALIZACIONES
export const useGeoComponents = async (
	formComponents: BlockComponent[],
	geoReferences: React.MutableRefObject<FormAnswerItemContainer | {}>,
	lang: En
) => {
	useEffect(() => {
		const requestGeo = async () => {
			// COMPONENTES DE LOCALIZACIÓN
			let hasLocations: boolean = formComponents.some(
				(component: BlockComponent) => component.name === 'geo' && component.switch_1
			)

			if (hasLocations) await setGeoRefs(formComponents, geoReferences, lang)
		}
		requestGeo()
	}, [formComponents, geoReferences, lang])
}
