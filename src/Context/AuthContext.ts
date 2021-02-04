import { createContext, Context } from 'react'

// KEYS
interface ContextProps {
	user: User | null
	business: Business | null
	isAnonymous: boolean
	setCompany: (company: Business | null) => unknown
}

// VALOR POR DEFECTO
const DefContext: ContextProps = {
	user: null,
	business: null,
	isAnonymous: false,
	setCompany: () => {},
}

// CONTEXTO
const AuthContext: Context<ContextProps> = createContext(DefContext)

export default AuthContext
