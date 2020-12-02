// REACT
import React from 'react'

// ESTILOS
import Styles from './Forms.module.scss'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// HOOKS
import { useCompany } from 'Hooks/Context'

// LENGUAJE
import { useStrings } from 'Hooks/Context'

// MATERIAL UI
import { Create } from '@material-ui/icons'

// HISTORY
import { useHistory } from 'react-router-dom'
import ROUTES from 'Env/Routes';


// COMPONENTE
const Visitor = () => {
	// LENGUAJE
	const lang = useStrings()
	// COMPANIA
	const company = useCompany()
	// HISTORIAL
	const history = useHistory()

	// REDIRECCIONAR A EDITAR EMPRESA
	const redirectEdit = () => {
		history.push(ROUTES.edit.replace(':companyURL', company?.url || ''))
	}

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
				<p style={{ fontSize: '1.5em' }}>{company?.description || ''}</p>
				<ButtonFA
					name={lang.visitor.edit}
					background='#1AA5BB2b'
					color='#346898'
					onClick={redirectEdit}
					icon={<Create />}
				/>
			</div>
			<div className={Styles.facilito_app}>Facilito app ©</div>
		</div>
	)
}

export default Visitor
