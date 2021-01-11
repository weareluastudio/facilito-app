// REACT
import React, { ComponentProps, useState } from 'react'

// CONTEXTO
import MainContext from 'Context/MainContext'

// STRINGS
import { En } from 'Env/Strings'
import Strs from 'Lang/Strings.json'

// HOOKS
import { useDarkmode, useMetaTitle } from 'Hooks/Fx'
import { useCompany } from 'Hooks/Context'

// VALOR POR DEFECTO
interface MainContextProviderState {
	lang: En
	langCode: string
	darkMode: boolean
}
const defMainValues: MainContextProviderState = {
	lang: Strs.es,
	langCode: 'es',
	darkMode: false,
}

const MainProvider: React.FC = (props: ComponentProps<'div'>) => {
	// ESTADO
	const [darkMode, setDarkmode] = useState<boolean>(false)

	// EMPRESA
	const company = useCompany()

	// HOOKS
	useDarkmode(setDarkmode)

	// ASIGNAR LENGUAJE
	defMainValues.langCode = company?.lang || 'es'
	if (company?.lang === 'es') defMainValues.lang = Strs.es
	else if (company?.lang === 'en') defMainValues.lang = Strs.en

	// TITULO
	useMetaTitle(defMainValues.lang.general.title)

	return (
		<MainContext.Provider value={{ ...defMainValues, darkMode }}>
			{props.children}
		</MainContext.Provider>
	)
}

export default MainProvider
