// REACT
import React, { useContext } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// COMPONENTES
import Map from 'Components/Map/Map'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'

const Geolocation: React.FC = () => {
	// FORM PROPS
	const { switch_2, text, helper, label } = useContext(FormContext)

	if (!switch_2) return <Map className={Styles.map} place={`${text},${helper} ${label}`} />
	else return null
}

export default Geolocation
