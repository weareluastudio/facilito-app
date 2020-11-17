import { createContext, Context } from 'react'

// KEYS
interface ContextProps {
	user: firebase.default.User | null
}

// VALOR POR DEFECTO
const DefContext: ContextProps = { user: null }

// CONTEXTO
const AuthContext: Context<ContextProps> = createContext(DefContext)

export default AuthContext
