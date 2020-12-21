// REACT
import React, { useState } from 'react'

// ROUTER
import { BrowserRouter, Switch, Route } from 'react-router-dom'

// STRINGS
import Strings from 'Lang/Strings.json'

// CONTEXTO
import MainContext from 'Context/MainContext'

// PAGINAS
import Admission from 'Pages/Admission/Admission'
import Calendar from 'Pages/Calendar/Calendar'
import Company from 'Pages/Company/Company'
import NewForm from 'Pages/NewForm/NewForm'
import Index from 'Pages/Index/Index'
import Forms from 'Pages/Forms/Forms'
import Form from 'Pages/Form/Form'
import Products from 'Pages/Products/Products'
import NewProduct from 'Pages/NewProduct/NewProduct'
import EditProduct from './../../Pages/EditProduct/EditProduct'

// INTERFACE
import { Es } from 'Env/Strings'

// HOOKS
import { useDarkmode, useUpdate } from 'Hooks/Fx'

// PROVIDERS
import { ThemeProvider } from '@material-ui/core'
import withAlerts from '@weareluastudio/lualert'
import AuthProvider from 'Providers/Auth'
import { theme } from 'Providers/Theme'

// RUTAS
import ROUTES from 'Env/Routes'

// COMPONENTES
import AppBar from 'Components/AppBar/AppBar'

// PAGINAS FORMULARIOS
import Answers from 'Views/Forms/Answers'
import Visitor from 'Views/Forms/Visitor'
import Edit from 'Views/Forms/Edit'

// ESTADO
interface AppState {
	darkMode: boolean
	langCode: string
	lang: Es
}

// ESTADO POR DEFECTO
const DefState: AppState = {
	langCode: 'ES',
	darkMode: false,
	lang: Strings.es,
}

const App: React.FC = () => {
	// ESTADO
	const [darkMode, setDarkmode] = useState<boolean>(false)

	// HOOKS
	useDarkmode(setDarkmode)
	useUpdate()

	return (
		<MainContext.Provider value={{ ...DefState, darkMode }}>
			<ThemeProvider theme={theme}>
				<BrowserRouter>
					<AuthProvider>
						<AppBar />
						<Switch>
							<Route exact path='/' component={Index} />
							<Route exact path={ROUTES.company} component={Company} />
							<Route exact path={ROUTES.newForm} component={NewForm} />
							<Route exact path={ROUTES.calendar} component={Calendar} />
							<Route exact path={ROUTES.forms} component={Forms} />
							<Route exact path={ROUTES.answers} component={Answers} />
							<Route exact path={ROUTES.edit} component={Edit} />
							<Route exact path={ROUTES.visitor} component={Visitor} />
							<Route exact path={ROUTES.form} component={Form} />
							<Route exact path={ROUTES.products} component={Products} />
							<Route exact path={ROUTES.newProduct} component={NewProduct} />
							<Route exact path={ROUTES.editProduct} component={EditProduct} />
							<Route exact path={ROUTES.admission} component={Admission} />
						</Switch>
					</AuthProvider>
				</BrowserRouter>
			</ThemeProvider>
		</MainContext.Provider>
	)
}

export default withAlerts(App, {
	confirmText: 'Aceptar',
	cancelText: 'Cancelar',
	confirmColor: '#511F73',
	blurred: true,
	zIndex: 5002,
})
