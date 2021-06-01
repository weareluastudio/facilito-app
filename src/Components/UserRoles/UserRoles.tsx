// REACT
import React, { useEffect, useState } from 'react'

// HOOKS
import { useCompany } from 'Hooks/Context'
import { getUser } from 'Utils/User'

// COMPONENTES
import UserRoleInput from './Components/UserRoleInput'

// PROPIEDADES
interface UserRoles {
	styles: { [index: string]: string }
}

const UserRoles: React.FC<UserRoles> = (props: UserRoles) => {
	// USUARIOS
	const [usersList, setUsersList] = useState<User[]>([])

	// COMPANY
	const company = useCompany()

	// OBTENER USUARIOS
	const users = company?.users || []
	useEffect(() => {
		// PROMESAS
		const userPromises = users.map(async (email: string) => getUser(email))

		// OBTENER
		Promise.all(userPromises).then((usersInfo: (User | null)[]) => {
			const usersFilter = usersInfo.filter(Boolean) as User[]
			setUsersList(usersFilter)
		})
	}, [users])

	return (
		<div style={{ width: '100%' }}>
			<section className={`${props.styles.cont_bancaria} ${props.styles.cont_bancaria_header}`}>
				<h1>Roles de usuarios</h1>
			</section>
			<div className={props.styles.cont_users}>
				{usersList.map((user: User) => (
					<UserRoleInput key={user.uid} user={user} styles={props.styles} />
				))}
			</div>
		</div>
	)
}

export default UserRoles
