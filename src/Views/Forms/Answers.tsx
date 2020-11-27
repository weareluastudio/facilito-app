// REACT
import React from 'react'

// COMPONENTES
import Topbar from 'Components/Topbar/Topbar'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// ESTILOS
import Styles from './Forms.module.scss'
import { Delete, KeyboardBackspace, SaveAlt, ViewList, Visibility } from '@material-ui/icons'

// LENGUAJE
import { useStrings } from 'Hooks/Context'
import { useHistory } from 'react-router-dom'

// COMPONENTE
const Answers = () => {
	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	const dataTmp = {
		img: 'https://image.freepik.com/vector-gratis/pizza-logo-vector_25327-119.jpg',
		name: 'Reservaciones',
		desc: 'Lucas Pizza',
		answers: [
			{
				id: '0001',
				name: 'Sergio',
				send: '21/09/2020 - 18:00:15',
				state: 'confirmado',
			},
			{
				id: '0002',
				name: 'Manuel',
				send: '14/11/2020 - 05:18:32',
				state: 'confirmado',
			},
			{
				id: '0003',
				name: 'Daniel',
				send: '07/10/2020 - 09:56:03',
				state: 'cancelado',
			},
		],
	}

	// REGRESAR AL INICIO
	const backRuta = () => {
		history.goBack()
	}

	return (
		<div className={Styles.container}>
			<Topbar search={false} />
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					<img src={dataTmp.img} alt={dataTmp.name} />
					<div className={Styles.header_info_text}>
						<h1>{dataTmp.name}</h1>
						<p>{dataTmp.desc}</p>
					</div>
					<ButtonFA
						name='Regresar'
						icon={<KeyboardBackspace />}
						color='#FFFFFF'
						background='#F0F0F01a'
						onClick={backRuta}></ButtonFA>
				</div>
				<ButtonFA
					name='Descargar datos'
					icon={<SaveAlt />}
					color='#FFFFFF'
					background='#1AA5BB80'
					onClick={backRuta}></ButtonFA>
			</section>
			<div
				className={Styles.div_center}
				style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
				<div className={Styles.list_header}>
					<ViewList style={{ marginRight: '12px' }} />
					<h1>
						{lang.answers.list} ({dataTmp.answers.length})
					</h1>
				</div>
				<table cellSpacing='0'>
					<thead>
						<tr>
							<th style={{borderTopLeftRadius: '5px', borderBottomLeftRadius: '5px'}} >#</th>
							<th>ID</th>
							<th>{lang.answers.name}</th>
							<th>{lang.answers.send}</th>
							<th>{lang.answers.state}</th>
							<th style={{borderTopRightRadius: '5px', borderBottomRightRadius: '5px'}} >{lang.answers.actions}</th>
						</tr>
					</thead>
					{dataTmp.answers.map((answer: any, index: number) => {
						return (
							<tr>
								<td>{index + 1}</td>
								<td>{answer.id}</td>
								<td>{answer.name}</td>
								<td>{answer.send}</td>
								<td>{answer.state}</td>
								<td>
									<Visibility style={{height: '20px', width: '20px', marginRight:'5px', color: '#3C3C3C'}} />
									<Delete style={{height: '20px', width: '20px', color: '#3C3C3C'}} />
								</td>
							</tr>
						)
					})}
				</table>
			</div>
		</div>
	)
}

export default Answers
