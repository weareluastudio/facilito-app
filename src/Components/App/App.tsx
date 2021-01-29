// REACT
import React from 'react'

// ROUTER
import { BrowserRouter, Switch, Route } from 'react-router-dom'

// PAGINAS
import Admission from 'Pages/Admission/Admission'
import Calendar from 'Pages/Calendar/Calendar'
import Company from 'Pages/Company/Company'
import NewForm from 'Pages/NewForm/NewForm'
import LiveTracking from 'Pages/LiveTracking/LiveTracking'
import SettingLiveTracking from 'Pages/LiveTracking/SettingLiveTracking'
import Index from 'Pages/Index/Index'
import Forms from 'Pages/Forms/Forms'
import Form from 'Pages/Form/Form'
import Products from 'Pages/Products/Products'
import NewProduct from 'Pages/NewProduct/NewProduct'
import EditProduct from './../../Pages/EditProduct/EditProduct'

// TEMPLATE
import Template from 'Views/Form/Templates/Template'

// HOOKS
import { useUpdate } from 'Hooks/Fx'

// PROVIDERS
import { ThemeProvider } from '@material-ui/core'
import MainProvider from 'Providers/Main'
import { theme } from 'Providers/Theme'
import withAlerts from '@weareluastudio/lualert'
import AuthProvider from 'Providers/Auth'

// RUTAS
import ROUTES from 'Env/Routes'

// PAGINAS FORMULARIOS
import Answers from 'Views/Forms/Answers'
import Visitor from 'Views/Forms/Visitor'
import Edit from 'Views/Forms/Edit'

// COMPONENTES
import AppBarContainer from 'Components/AppBar/AppBarContainer'

const App: React.FC = () => {
	useUpdate()

	return (
		<ThemeProvider theme={theme}>
			<BrowserRouter>
				<AuthProvider>
					<MainProvider>
						<AppBarContainer />
						<Switch>
							<Route exact path='/' component={Index} />
							<Route exact path={ROUTES.company} component={Company} />
							<Route exact path={ROUTES.newForm} component={NewForm} />
							<Route exact path={ROUTES.calendar} component={Calendar} />
							<Route exact path={ROUTES.liveTracking} component={LiveTracking} />
							<Route exact path={ROUTES.settingLiveTracking} component={SettingLiveTracking} />
							<Route exact path={ROUTES.forms} component={Forms} />
							<Route exact path={ROUTES.template} component={Template} />
							<Route exact path={ROUTES.answers} component={Answers} />
							<Route exact path={ROUTES.edit} component={Edit} />
							<Route exact path={ROUTES.visitor} component={Visitor} />
							<Route exact path={ROUTES.form} component={Form} />
							<Route exact path={ROUTES.products} component={Products} />
							<Route exact path={ROUTES.newProduct} component={NewProduct} />
							<Route exact path={ROUTES.editProduct} component={EditProduct} />
							<Route exact path={ROUTES.admission} component={Admission} />
						</Switch>
					</MainProvider>
				</AuthProvider>
			</BrowserRouter>
		</ThemeProvider>
	)
}

export default withAlerts(App, {
	confirmText: 'Aceptar',
	cancelText: 'Cancelar',
	confirmColor: '#511F73',
	blurred: true,
	zIndex: 5002,
})
