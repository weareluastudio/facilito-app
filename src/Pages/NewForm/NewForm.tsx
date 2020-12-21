// REACT
import React from 'react'
import { RouteComponentProps } from 'react-router-dom'

// QUERY STRING
import { parse } from 'querystring'

// VIEWS
import NewFormView from 'Views/NewForm/NewForm'

const NewForm = (props: RouteComponentProps) => {
	return (
		<NewFormView
			// @ts-ignore
			id={props.match.params.formID}
			formTitle={parse(props.location.search.substr(1)).title?.toString()}
		/>
	)
}

export default NewForm
