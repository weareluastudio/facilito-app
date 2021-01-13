import { createContext, Context } from 'react'

// STRINGS
import Strings from 'Lang/Strings.json'

// INTERFACE
import { En } from 'Env/Strings'

// KEYS
interface ContextProps {
	lang: En
	badge: string
	setBadge: (badge: string) => any
	langCode: string
	setLangCode: (langCode: 'es' | 'en') => any
	darkMode: boolean
}

// VALOR POR DEFECTO
const DefContext: ContextProps = {
	lang: Strings.es,
	langCode: 'es',
	setBadge: () => {},
	badge: 'Q',
	darkMode: false,
	setLangCode: () => {},
}

// CONTEXTO
const MainContext: Context<ContextProps> = createContext(DefContext)

export default MainContext
