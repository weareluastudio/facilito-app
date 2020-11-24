// REACT
import React, { ComponentProps, useCallback, useState } from 'react'

// CONTEXTO
import AuthContext from 'Context/AuthContext'

// HOOKS
import { useHistory } from 'react-router-dom'
import { useAuth } from 'Hooks/Auth'

// UTILS
import { getUser } from 'Utils/User'

let tmpPath: string = '/forms'
let count: number = 0
const AuthProvider: React.FC = (props: ComponentProps<'div'>) => {
	// ESTADO
	const [user, setUser] = useState<User | null>(null)

	// HISTORY
	const history = useHistory()
	const path = history.location.pathname
	if (count === 0) tmpPath = path
	count++

	// VALIDAR RUTA
	const form = /form\/.+/.test(path)
	const validate = user === null && path !== '/' && !form

	if (validate) history.replace('/')

	// LISTENER
	useAuth(
		useCallback(
			(cUser: firebase.default.User | null) => {
				if (cUser && cUser.email) {
					// LEER DE FIRESTORE
					getUser(cUser.email).then((user: User) => {
						// ACTUALIZAR ESTADO
						setUser(user)

						// VERIFICAR ESTADO DE RUTA
						if (cUser) {
							if (user.role) {
								if (!form && tmpPath !== '/' && tmpPath !== '/empresa') history.push(tmpPath)
								else history.push('/forms')
							} else history.push('/empresa')
						}
					})
				} else setUser(null)
			},
			[history, form]
		)
	)

	return <AuthContext.Provider value={{ user }}>{props.children}</AuthContext.Provider>
}

export default AuthProvider
