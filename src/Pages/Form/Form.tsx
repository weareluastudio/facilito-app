// REACT
import React from 'react'
import { RouteComponentProps } from 'react-router-dom'

// VIEWS
import FormView from 'Views/Form/Form'

const Form = (props: RouteComponentProps) => {
	// @ts-ignore
	return <FormView url={props.match.params.formURL} companyURL={props.match.params.companyURL} />
}

export default Form
