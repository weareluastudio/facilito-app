// REACT
import React from 'react'

// VISTAS
import Index from 'Views/Forms/Index'
import { useHistory } from 'react-router-dom'
import Answers from 'Views/Forms/Answers'

const Forms: React.FC = () => {
	const history = useHistory()

	const path = history.location.pathname
	if (path === '/forms') {
		return <Index />
	} else if (path === '/forms/answers') {
		return <Answers />
	} else {
		return <Index />
	}
}

export default Forms
