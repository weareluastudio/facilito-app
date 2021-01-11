import { createContext, Context } from 'react'

// STRINGS
import Strings from 'Lang/Strings.json'

// INTERFACE
import { En } from 'Env/Strings'

// KEYS
interface ContextProps {
	lang: En
	langCode: string
	setLangCode: (langCode: 'es' | 'en') => any
	darkMode: boolean
}

// VALOR POR DEFECTO
const DefContext: ContextProps = {
	lang: Strings.es,
	langCode: 'es',
	darkMode: false,
	setLangCode: () => {},
}

// CONTEXTO
const MainContext: Context<ContextProps> = createContext(DefContext)

export default MainContext
