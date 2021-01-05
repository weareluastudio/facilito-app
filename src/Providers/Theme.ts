import { createMuiTheme } from '@material-ui/core/styles'

export const theme = createMuiTheme({
	typography: {
		fontFamily: 'Orkney',
	},
	overrides: {
		MuiPaper: {
			rounded: {
				borderRadius: '10px',
			},
			root: {
				borderRadius: '10px',
				fontFamily: 'Orkney',
			},
		},
	},
	palette: {
		primary: {
			main: '#511F73',
		},
		info: {
			main: '#346898',
		},
	},
})
