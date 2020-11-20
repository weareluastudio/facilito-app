// REACT
import React, { ComponentProps, useState } from 'react'

// CONTEXTO
import AuthContext from 'Context/AuthContext'

// HOOKS
import { useHistory } from 'react-router-dom'
import { useAuth } from 'Hooks/Auth'

let tmpPath: string = '/enviar'
let count: number = 0
const AuthProvider: React.FC = (props: ComponentProps<'div'>) => {
	// ESTADO
	const [user, setUser] = useState<firebase.default.User | null>(null)

	// HISTORY
	const history = useHistory()
	const path = history.location.pathname
	if (count === 0) tmpPath = path
	count++

	// VALIDAR RUTA
	// const order = /orden\/.+/.test(path)
	// const validate = user === null && path !== '/' && !order

	// if (validate) history.replace('/')

	// LISTENER
	useAuth((cUser: firebase.default.User | null) => {
		// ACTUALIZAR ESTADO Y RUTA
		setUser(cUser)
		// if (cUser && !order) history.push(tmpPath)
		if (cUser && tmpPath === '/') history.push('/enviar')
	})

	return <AuthContext.Provider value={{ user }}>{props.children}</AuthContext.Provider>
}

export default AuthProvider
