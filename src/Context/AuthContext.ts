import { createContext, Context } from 'react'

// KEYS
interface ContextProps {
	user: User | null
	business: Business | null
	isAnonymous: boolean
}

// VALOR POR DEFECTO
const DefContext: ContextProps = { user: null, business: null, isAnonymous: false }

// CONTEXTO
const AuthContext: Context<ContextProps> = createContext(DefContext)

export default AuthContext
