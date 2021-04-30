// REACT
import React, { ComponentProps, useState, useEffect } from 'react'

// CONTEXTO
import MainContext from 'Context/MainContext'

// STRINGS
import { En } from 'Env/Strings'
import Strs from 'Lang/Strings.json'

// HOOKS
import { useDarkmode, useMetaTitle } from 'Hooks/Fx'
import { useCompany, useSetCompanyCtx } from 'Hooks/Context'
import { updateBusiness } from 'Utils/Business'

// VALOR POR DEFECTO
interface MainContextProviderState {
	lang: En
	darkMode: boolean
}
const defMainValues: MainContextProviderState = {
	lang: Strs.es,
	darkMode: false,
}

const MainProvider: React.FC = (props: ComponentProps<'div'>) => {
	// ESTADO
	const [darkMode, setDarkmode] = useState<boolean>(false)

	// LENGUAJE
	const [langCode, setLangCode] = useState<'es' | 'en'>('es')

	// MONEDA
	const [badge, setBadge] = useState<string>('GTQ')

	// EMPRESA
	const company = useCompany()
	const setCompany = useSetCompanyCtx()

	// ACTUALIZAR LENGUAJE
	const handleLangCode = (langCode: 'es' | 'en') => {
		// ESTADO
		setLangCode(langCode)

		// ACTUALIZAR CONTEXTO Y FIREBASE
		const tmpCompany: Business | null = company ? { ...company, lang: langCode } : null
		updateBusiness(tmpCompany).then(() => {
			setCompany(tmpCompany)
		})
	}

	// ACTUALIZAR MONEDA
	const handleBadge = (badge: string) => {
		// ESTADO
		setBadge(badge)

		// ACTUALIZAR CONTEXTO Y FIREBASE
		const tmpCompany: Business | null = company ? { ...company, badge } : null
		updateBusiness(tmpCompany).then(() => {
			setCompany(tmpCompany)
		})
	}

	// HOOKS
	useDarkmode(setDarkmode)

	// ASIGNAR LENGUAJE
	if (langCode === 'es') defMainValues.lang = Strs.es
	else if (langCode === 'en') defMainValues.lang = Strs.en

	// TITULO
	useMetaTitle(defMainValues.lang.general.title)

	// ASIGNAR LENGUAJE
	useEffect(() => {
		setLangCode(company?.lang || 'es')
		setBadge(company?.badge.trim() || 'GTQ')
	}, [company])

	return (
		<MainContext.Provider
			value={{
				...defMainValues,
				darkMode,
				langCode,
				setLangCode: handleLangCode,
				badge,
				setBadge: handleBadge,
			}}>
			{props.children}
		</MainContext.Provider>
	)
}

export default MainProvider
