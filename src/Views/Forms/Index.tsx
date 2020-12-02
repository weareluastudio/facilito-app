// REACT
import React, { useState, useEffect } from 'react'

// COMPONENTES
import Topbar from 'Components/Topbar/Topbar'
import Summary from 'Components/Summary/Summary'
import CreateForm from 'Components/CreateForm/CreateForm'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import FormViewResults from 'Components/CreateForm/FormViewResult'
import SelectFA from 'Components/ButtonFacilito/SelectFacilito'

// LENGUAJE
import { useCompany, useStrings, useUser } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Forms.module.scss'

// MATERIAL UI
import { Visibility } from '@material-ui/icons'
import { readForm } from 'Utils/Forms'
import { readFormAnswer } from './../../Utils/Forms'

interface FormInterface {
	forms: Form[]
	answers: FormAnswer[]
}

// COMPONENTE
const Index = () => {
	const [listForms, setListForms] = useState<FormInterface>({
		forms: [],
		answers: [],
	})

	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// COMPANIA
	const company = useCompany()

	// USUARIO
	const user = useUser()
	console.log('Company', company, '\nUser', user)

	// OBTENER EL LISTADO DE FORMULARIOS
	useEffect(() => {
		// LISTADO DE PROMESAS
		if (company && company.forms) {
			const listPromises = company.forms.map((id: string) => {
				return readForm(company.url, id)
			})

			Promise.all(listPromises).then((res: (Form | undefined)[]) => {
				const newList = res.filter((form: Form | undefined) => form !== undefined) as Form[]
				const answersPromises = newList.map((form2: Form) => {
					return readFormAnswer(company.url, form2.id)
				})

				Promise.all(answersPromises).then((response: FormAnswer[]) => {
					setListForms({ forms: newList, answers: response })
				})
			})
		}
	}, [company])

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
		period: ['21/09/2020', '21/10/2020'],
		qualification: [5, 10],
	}

	const optionsSelect = [
		{ name: 'Fecha de creacion', value: 0 },
		{ name: 'Fecha de inicio', value: 0 },
		{ name: 'Fecha de publicado', value: 0 },
	]

	// ENVIAR A VISITOR
	const sendVisitor = () => {
		history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
	}

	return (
		<div className={Styles.container}>
			<Topbar search={true} />
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					<img src={dataTmp.img} alt={company?.name} />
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
								respuestas={listForms.answers[key].data.length}
								state={form.public ? 'PUBLICADO' : 'RESERVA'}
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
