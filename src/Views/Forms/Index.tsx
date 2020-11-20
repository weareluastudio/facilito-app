// REACT
import React from 'react'

// COMPONENTES
import Topbar from 'Components/Topbar/Topbar'
import { Button } from '@material-ui/core'
import Summary from 'Components/Summary/Summary'

// ESTILOS
import Styles from './Index.module.scss'

// LENGUAJE
import { useStrings } from 'Hooks/Context'
import CreateForm from 'Components/CreateForm/CreateForm'

// COMPONENTE
const Index = () => {
	// LENGUAJE
	const lang = useStrings()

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

	return (
		<div className={Styles.container}>
			<Topbar search={true} />
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					<img src={dataTmp.img} alt={dataTmp.name} />
					<div className={Styles.header_info_text}>
						<h1>{dataTmp.name}</h1>
						<p>{dataTmp.desc}</p>
					</div>
					<Button>Ver como visitante</Button>
				</div>
				<Summary period={dataTmp.period} qualification={dataTmp.qualification} />
			</section>
			<div className={Styles.div_center}>
				<div className={Styles.center_info}>
					<h1>{lang.forms.forms}</h1>
					<p>{`${dataTmp.forms.length} ${lang.forms['forms-desc']} ${dataTmp.name}`}</p>
				</div>
				<Button>Filtrar por fecha de creacion</Button>
			</div>
			<section className={Styles.make_forms}>
				<CreateForm />
			</section>
		</div>
	)
}

export default Index
