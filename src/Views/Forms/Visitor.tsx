// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './Forms.module.scss'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import { readForm } from 'Utils/Forms'

// HOOKS
import { useCompany } from 'Hooks/Context'

// LENGUAJE
import { useStrings } from 'Hooks/Context'

// MATERIAL UI
import { Create } from '@material-ui/icons'

// HISTORY
import { useHistory } from 'react-router-dom'
import ROUTES from 'Env/Routes'

// COMPONENTE
const Visitor = () => {
	const [stateForm, setStateForms] = useState<Form[]>([])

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

	// OBTENER LOS FORMULARIOS
	useEffect(() => {
		// LISTADO DE PROMESAS
		if (company && company.forms) {
			const listPromises = company.forms.map((id: string) => {
				return readForm(company.url, id)
			})

			Promise.all(listPromises).then((res: (Form | undefined)[]) => {
				const newList = res.filter((form: Form | undefined) => form !== undefined) as Form[]
				setStateForms(newList)
			})
		}
	}, [company])

	console.log('Formularios', stateForm)

	return (
		<div
			className={`${Styles.container} ${Styles.background}`}
			style={{ justifyContent: 'center' }}>
			<div className={Styles.cont_company}>
				<img
					src={company?.picture?company.picture:'https://image.freepik.com/vector-gratis/pizza-logo-vector_25327-119.jpg'}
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
				<section className={Styles.cont_forms}>
					{stateForm.map((form: Form, i: number) => {
						if (form.public) {
							return (
								<div className={Styles.form_data} key={i}>
									<p>{form.title}</p>
								</div>
							)
						} else {
							return ''
						}
					})}
				</section>
			</div>
			<div className={Styles.facilito_app}>Facilito app ©</div>
		</div>
	)
}

export default Visitor
