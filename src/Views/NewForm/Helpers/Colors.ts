// MATERIAL
import { createMuiTheme } from '@material-ui/core/styles'

// TEMA
export const generateTheme = (defColors: string[]) =>
	createMuiTheme({
		palette: {
			primary: {
				main: defColors[0],
			},
			secondary: {
				main: defColors[1],
			},
			info: {
				main: defColors[1],
			},
		},
	})
