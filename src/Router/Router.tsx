// REACT
import React from 'react'

// ROUTER
import { Switch, Route } from 'react-router-dom'

import withAlerts from '@weareluastudio/lualert'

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
import EditProduct from 'Pages/EditProduct/EditProduct'
import Landing from 'Pages/Landing/Landing'
import LiveTracking from 'Pages/LiveTracking/LiveTracking'
import PublicLiveTracking from 'Views/LiveTracking/PublicLiveTracking'
import PermissionsProvider from 'Providers/Permissions'

// RUTAS
import ROUTES from 'Env/Routes'

// PAGINAS FORMULARIOS
import Answers from 'Views/Forms/Answers'
import Visitor from 'Views/Forms/Visitor'
import Edit from 'Views/Forms/Edit'
import Setting from 'Views/LiveTracking/Setting'

const Router = () => {
	return (
		<PermissionsProvider>
			<Switch>
				<Route exact path='/' component={Landing} />
				<Route exact path='/cuenta' component={Index} />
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
				<Route exact path={ROUTES.liveTracking} component={LiveTracking} />
				<Route exact path={ROUTES.settingLiveTracking} component={Setting} />
				<Route exact path={ROUTES.publicLiveTracking} component={PublicLiveTracking} />
			</Switch>
		</PermissionsProvider>
	)
}

export default withAlerts(Router, {
	confirmText: 'Aceptar',
	cancelText: 'Cancelar',
	confirmColor: '#511F73',
	blurred: true,
	zIndex: 5002,
})
