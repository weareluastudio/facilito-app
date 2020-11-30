// REACT
import React, { ComponentProps, useCallback, useState } from 'react'

// CONTEXTO
import AuthContext from 'Context/AuthContext'

// HOOKS
import { useHistory } from 'react-router-dom'
import { useAuth } from 'Hooks/Auth'

// UTILS
import { signingAnonymously } from 'Utils/Auth'
import { getUser } from 'Utils/User'
import { getCompany } from 'Utils/Business'

// RUTAS
import ROUTES from 'Env/Routes'

let tmpPath: string = ROUTES.forms
let count: number = 0

// ESTADO
interface ProviderState {
	user: User | null
	business: Business | null
	isAnonymous: boolean
}

// INICIAR
const defState: ProviderState = {
	user: null,
	business: null,
	isAnonymous: false,
}

const AuthProvider: React.FC = (props: ComponentProps<'div'>) => {
	// ESTADO
	const [userData, setUserData] = useState<ProviderState>({ ...defState })

	// HISTORY
	const history = useHistory()
	const path = history.location.pathname
	if (count === 0) tmpPath = path
	count++

	// VALIDAR RUTA
	const form = /f\/.+\/.+/.test(path)
	const validate = userData.user === null && path !== '/' && !form

	if (validate) history.replace('/')

	// LISTENER
	useAuth(
		useCallback(
			(cUser: firebase.default.User | null) => {
				if (cUser && cUser.email) {
					// LEER DE FIRESTORE
					getUser(cUser.email).then((user: User | null) => {
						// OBTENER EMPRESA
						if (user)
							getCompany(user.business).then((business: Business | null) => {
								// ACTUALIZAR ESTADO
								setUserData({ user, business, isAnonymous: false })

								// VERIFICAR ESTADO DE RUTA
								if (cUser) {
									if (user.role) {
										// REGRESAR A PATH ORIGINAL
										if (!form && tmpPath !== '/' && tmpPath !== ROUTES.company)
											history.push(tmpPath)
										// REDIRECT A FORMULARIOS
										else if (!form) history.push(ROUTES.forms)
									} else history.push(ROUTES.company)
								}

								// INICIAR ANÓNIMO
								if (form && !cUser) signingAnonymously()

								// ACTUALIZAR ESTADO
								if (cUser?.isAnonymous)
									setUserData({ user: null, business: null, isAnonymous: true })
							})
					})
				} else setUserData({ ...defState })
			},
			[history, form]
		)
	)

	return <AuthContext.Provider value={userData}>{props.children}</AuthContext.Provider>
}

export default AuthProvider
