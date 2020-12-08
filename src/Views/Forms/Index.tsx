// REACT
import React, { useState } from 'react'

// COMPONENTES
import FormViewResults from 'Components/CreateForm/FormViewResult'
import SelectFA from 'Components/ButtonFacilito/SelectFacilito'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import CreateForm from 'Components/CreateForm/CreateForm'
import Summary from 'Components/Summary/Summary'

// LENGUAJE
import { useCompany, useStrings } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Forms.module.scss'

// MATERIAL UI
import Visibility from '@material-ui/icons/Visibility'
import Business from '@material-ui/icons/Business'

// HOOKS
import { useForms } from 'Hooks/Form'

// ESTADO

// COMPONENTE
const Index = () => {
	// ESTADO
	const [listForms, setListForms] = useState<FormInterface>({
		forms: [],
		answers: [],
	})

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()

	// OBTENER EL LISTADO DE FORMULARIOS
	useForms(setListForms, company?.url)

	const dataTmp = {
		img: 'https://image.freepik.com/vector-gratis/pizza-logo-vector_25327-119.jpg',
		name: 'Lucas Pizza',
		desc: 'Alimentos y bebidas',
		forms: [
			{
				title: 'Reservaciones',
				state: true,
				responses: 7,
			},
			{
				title: 'Menu',
				state: true,
				responses: 13,
			},
		],
		period: ['04/11/2020', '30/12/2020'],
		qualification: [0, 10],
	}

	const optionsSelect = [
		{ name: 'De más antiguos a más recientes', value: 0 },
		{ name: 'De más recientes a más antiguos', value: 1 },
	]

	// ENVIAR A VISITOR
	const sendVisitor = () => {
		history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
	}

	return (
		<div className={Styles.container}>
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					{!company?.picture ? <Business /> : <img src={company?.picture} alt={company?.name} />}
					<div className={Styles.header_info_text}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
					<ButtonFA
						name='Ver como visitantes'
						icon={<Visibility />}
						onClick={sendVisitor}
						color='#FFFFFF'
						background='#F0F0F01a'></ButtonFA>
				</div>
				<Summary period={dataTmp.period} qualification={dataTmp.qualification} />
			</section>
			<div className={Styles.div_center}>
				<div className={Styles.center_info}>
					<h1>{lang.forms.forms}</h1>
					<p>{`${listForms.forms.length} ${lang.forms['forms-desc']} ${company?.name}`}</p>
				</div>
				<SelectFA options={optionsSelect} width='355px' background='#F0F0F0' />
			</div>
			<section className={Styles.make_forms}>
				<div className={Styles.make_forms_titles}>
					<h1 style={{ fontWeight: 'normal' }}>{lang.forms['create-form']}</h1>
					<h1>Formularios recientes</h1>
				</div>
				<div className={Styles.make_forms_view}>
					<CreateForm />
					<div style={{ width: '60px' }} />
					{listForms.forms.map((form: Form, key: number) => {
						return (
							<FormViewResults
								key={key}
								id={form.id}
								respuestas={listForms.answers[key] ? listForms.answers[key].data.length : 0}
								state={form.public}
								title={form.title}
								metodos={form.answersConnection?.methods}
							/>
						)
					})}
				</div>
			</section>
		</div>
	)
}

export default Index
