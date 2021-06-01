// REACT
import React from 'react'

// COMPONENTES
import SelectForm from 'Components/InputForm/SelectForm'

// HOOKS
import { useStrings } from 'Hooks/Context'

// HELPERS
import { rolesMapped } from '../Helpers/Roles'
import { changeUserRole } from 'Utils/User'

// PROPS
interface UserRoleInputProps {
	styles: { [id: string]: string }
	user: User
}
const UserRoleInput: React.FC<UserRoleInputProps> = (props: UserRoleInputProps) => {
	// STRINGS
	const lang = useStrings()

	// ROLES
	const roles = rolesMapped(lang.admission.role.roles)

	// ASIGNAR NUEVO ROL
	const onChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
		// VALORES
		const { value } = ev.target

		// CAMBIAR ROL DE USUARIO
		changeUserRole(props.user.email, value || 'editor')
	}

	return (
		<div className={props.styles.cont_user}>
			<div>
				<img src={props.user.picture || ''} alt={`Profile ${props.user.name}`} />
				<div>
					<p>{props.user.name}</p>
					<p>{props.user.email}</p>
				</div>
			</div>
			<SelectForm
				inputName='role'
				name={lang.admission.role.label}
				onChange={onChange}
				options={roles}
				width='45%'
				margin='0px 0px 10px 0px'
				defautlValue={props.user.role || 'editor'}
			/>
		</div>
	)
}

export default UserRoleInput
