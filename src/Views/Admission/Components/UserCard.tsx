// REACT
import React from 'react'

// ICONOS
import Person from '@material-ui/icons/Person'
import Phone from '@material-ui/icons/Phone'
import Email from '@material-ui/icons/Email'
import Edit from '@material-ui/icons/Edit'

// PROPIEDADES
interface UserCardProps {
	admission?: Admission
}

const UserCard = (props: UserCardProps) => {
	return (
		<>
			{props.admission?.user.picture ? (
				<img src={props.admission?.user.picture} alt='User' />
			) : (
				<Person />
			)}
			<div>
				<p>
					<Edit />
					{props.admission?.user.name}
				</p>
				<p>
					<Email /> {props.admission?.user.email}
				</p>
				{props.admission?.user.phone && (
					<p>
						<Phone /> {props.admission.user.phone}
					</p>
				)}
			</div>
		</>
	)
}

export default UserCard
