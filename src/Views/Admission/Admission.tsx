// REACT
import React, { useRef, useState } from 'react'

// ESTILOS
import Styles from './Admission.module.scss'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// ICONOS
import Business from '@material-ui/icons/Business'

// HOOKS
import { useAdmission } from 'Hooks/Business'
import { useHistory } from 'react-router-dom'

// MATERIAL
import Button from '@material-ui/core/Button'
import ROUTES from 'Env/Routes'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import Select from '@material-ui/core/Select'
import MenuItem from '@material-ui/core/MenuItem'
import { saveAdmission } from './Helpers/Save'
import { handleRoleChange } from './Helpers/Roles'
import UserCard from './Components/UserCard'

interface AdmissionViewProps {
	id: string
}

const AdmissionView = (props: AdmissionViewProps) => {
	// ESTADO
	const [admission, setAdmission] = useState<Admission | undefined>()

	// REFERENCIAS
	const roleRef: React.MutableRefObject<'admin' | 'user'> = useRef('user')

	// COMPANY
	const company = useCompany()

	// STRINGS
	const lang = useStrings()

	// HISTORIAL
	const history = useHistory()

	// REGRESAR A FORMULARIOS
	const goToForms = () => history.push(ROUTES.forms)

	// ADMITIR
	const saveAdmissionEv = saveAdmission(history, lang, company, props.id, roleRef, admission)

	// LEER
	useAdmission(props.id, setAdmission)

	// AGREGAR ROLL
	const handleRoleChangeEv = handleRoleChange(roleRef)

	if (admission)
		return (
			<div className={Styles.container}>
				{/* HEADER DE EMPRESA */}
				<div className={Styles.business}>
					{company?.picture ? <img src={company.picture} alt='Company' /> : <Business />}
					<div className={Styles.businessDescription}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
				</div>

				{/* INFORMACIÓN DE USUARIO */}
				<div className={Styles.info}>
					<h2>{lang.admission.title}</h2>
					<p>{lang.admission.text.replace('{{ name }}', admission?.user.name || '')}</p>
					<div className={Styles.userInfo}>
						{/* TARJETA DE USUARIO */}
						<UserCard admission={admission} />

						{/* SELECT DE ROLE */}
						<FormControl className={Styles.selectRole}>
							<InputLabel id='role-select'>{lang.admission.role.label}</InputLabel>
							<Select
								defaultValue='user'
								required
								labelId='role-select'
								id='role'
								onChange={handleRoleChangeEv}>
								<MenuItem value='admin'>{lang.admission.role.roles[0]}</MenuItem>
								<MenuItem value='user'>{lang.admission.role.roles[1]}</MenuItem>
							</Select>
						</FormControl>
					</div>

					{/*  FORMULARIO */}
					<form className={Styles.actions} onSubmit={saveAdmissionEv}>
						<Button type='button' onClick={goToForms}>
							{lang.admission.buttons[0]}
						</Button>
						<Button type='submit' onClick={saveAdmissionEv} color='primary' variant='contained'>
							{lang.admission.buttons[1]}
						</Button>
					</form>
				</div>
			</div>
		)
	else return <></>
}

export default AdmissionView
