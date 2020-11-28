// REACT
import React from 'react'
import { RouteComponentProps } from 'react-router-dom'

// VIEWS
import NewFormView from 'Views/NewForm/NewForm'

const NewForm = (props: RouteComponentProps) => {
	// @ts-ignore
	return <NewFormView id={props.match.params.formID} />
}

export default NewForm
