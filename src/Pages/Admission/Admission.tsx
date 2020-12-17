// REACT
import React from 'react'
import { RouteComponentProps } from 'react-router-dom'

// VISTAS
import AdmissionView from 'Views/Admission/Admission'

const Admission = (props: RouteComponentProps) => {
	// @ts-ignore
	return <AdmissionView id={props.match.params.id} />
}

export default Admission
