import { createContext, Context } from 'react'

// STRINGS
import Strings from 'Lang/Strings.json'

// INTERFACE
import { En } from 'Env/Strings'

// KEYS
interface ContextProps {
	lang: En
	langCode: string
	darkMode: boolean
}

// VALOR POR DEFECTO
const DefContext: ContextProps = { lang: Strings.es, langCode: 'es', darkMode: false }

// CONTEXTO
const MainContext: Context<ContextProps> = createContext(DefContext)

export default MainContext
