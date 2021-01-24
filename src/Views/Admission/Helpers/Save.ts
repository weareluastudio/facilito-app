// TYPES
import ROUTES from 'Env/Routes'
import { En } from 'Env/Strings'

// UTILS
import { addUserToCompany, deleteAdmission } from 'Utils/Business'
import { addCompanyToUser } from 'Utils/User'

// ADMITIR
export const saveAdmission = (
	history: any,
	lang: En,
	company: Business | null,
	id: string,
	roleRef: React.MutableRefObject<'admin' | 'user'>,
	admission?: Admission
) => (ev: React.FormEvent | React.MouseEvent) => {
	ev.preventDefault()

	// ALERTA DE INICIO
	window.Alert({ ...lang.admission.wait, type: 'window', fixed: true })

	// AGREGAR USUARIO
	if (company?.id && admission?.user.email)
		addUserToCompany(company?.id, admission?.user.email).then(() =>
			addCompanyToUser(roleRef.current, admission.user.email, company.id).then(() => {
				deleteAdmission(id).then(() => {
					history.push(ROUTES.forms)
					window.hideAlert()
				})
			})
		)
}
