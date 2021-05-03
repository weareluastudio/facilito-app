// REACT
import React from 'react'

// ROUTER
import { BrowserRouter } from 'react-router-dom'

// TEMPLATE

// HOOKS
import { useUpdate } from 'Hooks/Fx'

// PROVIDERS
import { ThemeProvider } from '@material-ui/core'
import AuthProvider from 'Providers/Auth'
import MainProvider from 'Providers/Main'
import { theme } from 'Providers/Theme'

// COMPONENTES
import AppBarContainer from 'Components/AppBar/AppBarContainer'

// RUTAS
import Footer from 'Components/Footer/Footer'
import Router from 'Router/Router'

const App: React.FC = () => {
	// HOOK DE ACTUALIZACIÓN SERVICE WORKER
	useUpdate()

	return (
		<ThemeProvider theme={theme}>
			<BrowserRouter>
				<AuthProvider>
					<MainProvider>
						<AppBarContainer />
						<Router />
						<Footer />
					</MainProvider>
				</AuthProvider>
			</BrowserRouter>
		</ThemeProvider>
	)
}

export default App
