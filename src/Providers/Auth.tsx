// REACT
import React, { ComponentProps, useCallback, useState } from 'react'

// CONTEXTO
import AuthContext from 'Context/AuthContext'

// HOOKS
import { useHistory } from 'react-router-dom'
import { useAuth } from 'Hooks/Auth'

// UTILS
import { signingAnonymously } from 'Utils/Auth'
import { getCompany } from 'Utils/Business'
import { getUser } from 'Utils/User'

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
	const company = /e\/.+/.test(path)
	const form = /f\/.+\/.+/.test(path)
	const validate = userData.user === null && path !== '/' && !form && !company

	if (validate) history.replace('/')

	// ACTUALIZAR COMPANY
	const setCompany = (business: Business | null) => {
		setUserData((prevUserData: ProviderState) => ({ ...prevUserData, business }))
	}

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
										if (!form && !company && tmpPath !== '/' && tmpPath !== ROUTES.company)
											history.push(tmpPath)
										// REDIRECT A FORMULARIOS
										else if (!form && !company) history.push(ROUTES.forms)
									} else history.push(ROUTES.company)
								}
							})
					})
				} else {
					// INICIAR ANÓNIMO
					if ((form || company) && !cUser) signingAnonymously()

					// ACTUALIZAR ESTADO
					if (cUser?.isAnonymous) setUserData({ user: null, business: null, isAnonymous: true })
				}
			},
			[history, form, company]
		)
	)

	return (
		<AuthContext.Provider value={{ ...userData, setCompany }}>
			{props.children}
		</AuthContext.Provider>
	)
}

export default AuthProvider
