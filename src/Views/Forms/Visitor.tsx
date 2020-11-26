// REACT
import React from 'react'

// ESTILOS
import Styles from './Forms.module.scss'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// HOOKS
import { useCompany } from 'Hooks/Context'

// LENGUAJE
// import { useStrings } from 'Hooks/Context'
import { Create } from '@material-ui/icons'

// COMPONENTE
const Visitor = () => {
	// LENGUAJE
	// const lang = useStrings()

	const company = useCompany()

	return (
		<div
			className={`${Styles.container} ${Styles.background}`}
			style={{ justifyContent: 'center' }}>
			<div className={Styles.cont_company}>
				<img
					src={'https://image.freepik.com/vector-gratis/pizza-logo-vector_25327-119.jpg'}
					alt={company?.name}
				/>
				<h1>{company?.name}</h1>
				<p>{company?.category}</p>
				<p style={{fontSize: '1.5em'}}>{company?.description || ''}</p>
				<ButtonFA name='Editar perfil' background='#1AA5BB2b' color='#346898' icon={<Create />} />
			</div>
			<div className={Styles.facilito_app}>Facilito app ©</div>
		</div>
	)
}

export default Visitor
