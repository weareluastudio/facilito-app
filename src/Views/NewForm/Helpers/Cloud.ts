// UTILS
import { En } from 'Env/Strings'
import saveFormSchema, { saveUrl } from 'Utils/Forms'

// GUARDAR FORMULARIO EN CLOUD
export const saveFormOnCloud = async (
	ctrl: boolean,
	componentsList: React.MutableRefObject<BlockComponent[]>,
	formData: React.MutableRefObject<Form>,
	company: Business | null,
	lang: En,
	enableUrl: React.MutableRefObject<boolean>
) => {
	// BUSCAR ERRORES
	if (ctrl) {
		// ERROR
		let emptyError: boolean = false

		// RECORRER
		const componentsCopy = [...componentsList.current]
		componentsCopy.forEach((component: BlockComponent) => {
			if (component.name !== 'multiple') {
				if (component.name !== 'image' && component.name !== 'video') {
					if (component.label.length === 0)
						// ERROR
						emptyError = true
					if (component.name === 'link') {
						if (component.href?.length === 0) emptyError = true
					} else if (component.name === 'date') {
						if (!component.time || !component.duration || component.duration === 0)
							emptyError = true
					} else if (component.helper.length === 0 && !component.values) emptyError = true
					if (component.values && component.values[0] === '') emptyError = true
				} else if (!component.alt || component.alt?.length === 0) emptyError = true
			}
		})

		// ALERTA DE ERROR
		if (emptyError) window.Alert({ ...lang.newForm.emptyAlert, type: 'error' })
	}

	// GUARDAR URL
	if (enableUrl.current && company?.url) {
		saveUrl(
			company?.url,
			formData.current.id,
			`https://appfacilito.com/f/${company?.url}/${formData.current.url}`
		)
		enableUrl.current = false
	}

	// GUARDAR
	formData.current.components = componentsList.current
	if (company) await saveFormSchema(company?.url, formData.current)
}
