// TYPES
import { En } from 'Env/Strings'

// UTILS
import { sendAdmissionRequestCompany, sendAdmissionRequest } from 'Utils/Business'

export const saveFormData = (
	isNewCompany: boolean,
	businessData: Business,
	lang: En,
	user: User | null,
	selectedBusiness: Business | null
) => (event: React.MouseEvent) => {
	event.preventDefault()

	// ENVIAR SI ES NUEVA
	if (isNewCompany) {
		// ALERTA DE INICIO
		window.Alert({ ...lang.business.wait, type: 'window' })

		// NUEVA EMPRESA
		if (isNewCompany && user) {
			businessData.id = businessData.url
			sendAdmissionRequestCompany(user.name, businessData).then(() =>
				window.Alert({ ...lang.business.newBrand.onSend, type: 'window' })
			)
		}
	} else {
		// ALERTA DE INICIO
		window.Alert({ ...lang.business.waitYet, type: 'window' })

		// ENVIAR
		if (user?.name && selectedBusiness)
			sendAdmissionRequest(user?.name, selectedBusiness).then(() =>
				window.Alert({ ...lang.business.yetBrand.onSend, type: 'window', fixed: true })
			)
	}
}
