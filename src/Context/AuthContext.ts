import { createContext, Context } from 'react'

// KEYS
interface ContextProps {
	user: User | null
	business: Business | null
}

// VALOR POR DEFECTO
const DefContext: ContextProps = { user: null, business: null }

// CONTEXTO
const AuthContext: Context<ContextProps> = createContext(DefContext)

export default AuthContext
