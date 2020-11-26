// REACT
import React from 'react'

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

// COMPONENTE
const Index = () => {
	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// COMPANIA
	const company = useCompany()

	// USUARIO
	const user = useUser()
	console.log('Company', company, '\nUser', user)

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
		history.push(ROUTES.visitor)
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
					<p>{`${dataTmp.forms.length} ${lang.forms['forms-desc']} ${company?.name}`}</p>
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
					{dataTmp.forms.map((res: any, key: number) => {
						return (
							<FormViewResults
								key={key}
								respuestas={res.responses}
								state={res.state ? 'PUBLICADO' : 'RESERVA'}
								title={res.title}
							/>
						)
					})}
				</div>
			</section>
		</div>
	)
}

export default Index
