// REACT
import React, { Component } from 'react'
import { RouteComponentProps } from 'react-router-dom'

// VIEWS
import FormView from 'Views/Form/Form'

export default class Form extends Component<RouteComponentProps> {
	render() {
		return (
			<FormView
				// @ts-ignore
				url={this.props.match.params.formURL}
				// @ts-ignore
				companyURL={this.props.match.params.companyURL}
			/>
		)
	}
}
