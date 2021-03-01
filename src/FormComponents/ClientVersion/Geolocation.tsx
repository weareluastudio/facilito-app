// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// COMPONENTES
import Map from 'Components/Map/Map'

interface GeolocationProps extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
}

const Geolocation = ({ switch_2, label, text, helper }: GeolocationProps) => {
	if (!switch_2) return <Map className={Styles.map} place={`${text},${helper} ${label}`} />
	else return null
}

export default Geolocation
