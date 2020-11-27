// REACT
import React from 'react'
import { useHistory } from 'react-router-dom'

// VISTAS
import Index from 'Views/Forms/Index'
import Answers from 'Views/Forms/Answers'
import Visitor from 'Views/Forms/Visitor'
import Edit from 'Views/Forms/Edit';

// RUTAS
import ROUTES from 'Env/Routes'

const Forms: React.FC = () => {
	const history = useHistory()

	const path = history.location.pathname
	switch (path) {
		case ROUTES.forms:
			return <Index />
		case ROUTES.answers:
			return <Answers />
		case ROUTES.visitor:
			return <Visitor />
		case ROUTES.edit:
			return <Edit />
		default:
			return <Index />
	}
}

export default Forms
