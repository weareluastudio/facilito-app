// REACT
import React, { MutableRefObject, useRef, useState, ChangeEvent } from 'react'

// ESTILOS
import Styles from './Admission.module.scss'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// ICONOS
import Business from '@material-ui/icons/Business'
import Person from '@material-ui/icons/Person'
import Phone from '@material-ui/icons/Phone'
import Email from '@material-ui/icons/Email'
import Edit from '@material-ui/icons/Edit'

// HOOKS
import { useAdmission } from 'Hooks/Business'
import { useHistory } from 'react-router-dom'

// MATERIAL
import Button from '@material-ui/core/Button'
import ROUTES from 'Env/Routes'
import { addUserToCompany, deleteAdmission } from 'Utils/Business'
import { addCompanyToUser } from 'Utils/User'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import Select from '@material-ui/core/Select'
import MenuItem from '@material-ui/core/MenuItem'

interface AdmissionViewProps {
	id: string
}

const AdmissionView = (props: AdmissionViewProps) => {
	// ESTADO
	const [admission, setAdmission] = useState<Admission | undefined>()

	// REFERENCIAS
	const roleRef: MutableRefObject<'admin' | 'user'> = useRef('user')

	// COMPANY
	const company = useCompany()

	// STRINGS
	const lang = useStrings()

	// HISTORIAL
	const history = useHistory()

	// REGRESAR A FORMULARIOS
	const goToForms = () => history.push(ROUTES.forms)

	// ADMITIR
	const saveAdmission = (ev: any) => {
		ev.preventDefault()

		// ALERTA DE INICIO
		window.Alert({ ...lang.admission.wait, type: 'window', fixed: true })

		// AGREGAR USUARIO
		if (company?.id && admission?.user.email)
			addUserToCompany(company?.id, admission?.user.email).then(() =>
				addCompanyToUser(roleRef.current, admission.user.email, company.id).then(() => {
					deleteAdmission(props.id).then(() => {
						history.push(ROUTES.forms)
						window.hideAlert()
					})
				})
			)
	}

	// LEER
	useAdmission(props.id, setAdmission)

	// AGREGAR ROLL
	const handleRoleChange = (ev: ChangeEvent<{ name?: string | undefined; value: unknown }>) => {
		const value = ev.target.value
		// @ts-ignore
		roleRef.current = value
	}

	if (admission)
		return (
			<div className={Styles.container}>
				<div className={Styles.business}>
					{company?.picture ? <img src={company.picture} alt='Company' /> : <Business />}
					<div className={Styles.businessDescription}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
				</div>
				<div className={Styles.info}>
					<h2>{lang.admission.title}</h2>
					<p>{lang.admission.text.replace('{{ name }}', admission?.user.name || '')}</p>
					<div className={Styles.userInfo}>
						{admission?.user.picture ? (
							<img src={admission?.user.picture} alt='User' />
						) : (
							<Person />
						)}
						<div>
							<p>
								<Edit />
								{admission.user.name}
							</p>
							<p>
								<Email /> {admission.user.email}
							</p>
							{admission.user.phone && (
								<p>
									<Phone /> {admission.user.phone}
								</p>
							)}
						</div>
						<FormControl className={Styles.selectRole}>
							<InputLabel id='role-select'>{lang.admission.role.label}</InputLabel>
							<Select
								defaultValue='user'
								required
								labelId='role-select'
								id='role'
								onChange={handleRoleChange}>
								<MenuItem value='admin'>{lang.admission.role.roles[0]}</MenuItem>
								<MenuItem value='user'>{lang.admission.role.roles[1]}</MenuItem>
							</Select>
						</FormControl>
					</div>
					<form className={Styles.actions} onSubmit={saveAdmission}>
						<Button type='button' onClick={goToForms}>
							{lang.admission.buttons[0]}
						</Button>
						<Button type='submit' onClick={saveAdmission} color='primary' variant='contained'>
							{lang.admission.buttons[1]}
						</Button>
					</form>
				</div>
			</div>
		)
	else return <></>
}

export default AdmissionView
