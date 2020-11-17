// REACT
import { useEffect } from 'react'

// TOOLS
import { isDark } from 'Env/Globals'
import { toggleDarkMode } from 'Utils/Tools'

// DARK MODE
export const useDarkmode = (setState: (darkMode: boolean) => any) =>
	useEffect(() => {
		// OBTENER VALOR ACTUAL
		const currentDark: boolean = window.localStorage.getItem('darkmode') === '1'

		// DETECTAR TEMA DE OS
		if (isDark) window.localStorage.setItem('darkmode', '1')

		// CAMBIAR CSS
		toggleDarkMode()

		// ACTUALIZAR ESTADO
		setState(currentDark)
	}, [setState])
