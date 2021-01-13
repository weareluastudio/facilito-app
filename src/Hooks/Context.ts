// REACT
import { useContext } from 'react'

// CONTEXTOS
import MainContext from 'Context/MainContext'
import AuthContext from 'Context/AuthContext'

// STRINGS
export const useStrings = () => {
	const { lang } = useContext(MainContext)
	return lang
}

// STRINGS
export const useLangCode = () => {
	const { langCode } = useContext(MainContext)
	return langCode
}

// DARKMODE
export const useDarkValue = () => {
	const { darkMode } = useContext(MainContext)
	return darkMode
}

// AUTH
export const useUser = () => {
	const { user } = useContext(AuthContext)
	return user
}

// ANONYMOUS
export const useAnonymous = () => {
	const { isAnonymous } = useContext(AuthContext)
	return isAnonymous
}

// EMPRESA
export const useCompany = () => {
	const { business } = useContext(AuthContext)
	return business
}

export const useSetCompanyCtx = () => {
	const { setCompany } = useContext(AuthContext)
	return setCompany
}

export const useSetLangCodeCtx = () => {
	const { setLangCode } = useContext(MainContext)
	return setLangCode
}

export const useBadge = () => {
	const { badge } = useContext(MainContext)
	return badge
}

export const useSetBadgeCtx = () => {
	const { setBadge } = useContext(MainContext)
	return setBadge
}
