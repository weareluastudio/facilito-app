// REACT
import React, { useState, useEffect } from 'react'

// COMPONENTES
import Topbar from 'Components/Topbar/Topbar'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// ESTILOS
import Styles from './Forms.module.scss'
import { Delete, KeyboardBackspace, SaveAlt, ViewList, Visibility } from '@material-ui/icons'

// LENGUAJE
import { useHistory } from 'react-router-dom'

import { useAnswers } from 'Hooks/Form'
import { useCompany, useStrings } from 'Hooks/Context'
import { RouteComponentProps } from 'react-router-dom'
import ShowAnswer from 'Components/ShowAnswer/ShowAnswer'
import useFormSchema from 'Hooks/Form'
import { parseDate } from 'Utils/Tools'

// COMPONENTE
const Answers = (props: RouteComponentProps) => {
	const [answers, setAnswers] = useState<FormAnswer | null>(null)
	const [form, setForm] = useState<Form | undefined>()
	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// COMAPANY
	const company = useCompany()

	// ID
	// @ts-ignore
	const id = props.match.params.formID

	// FORMULARIO
	useFormSchema(id, setForm, true, company?.url)

	// SETEAR LAS RESPUESTAS
	useAnswers(id, setAnswers, company?.url)

	useEffect(() => {}, [id])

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

	// MOSTRAR RESPUESTAS
	const showAnswers = (answer: any) => () => {
		window.Alert({
			title: 'Respuestas',
			body: '',
			type: 'confirm',
			customElements: <ShowAnswer answer={answer} />,
		})
	}

	return (
		<div className={Styles.container}>
			<Topbar search={false} />
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					<img src={company?.picture || ''} alt={dataTmp.name} />
					<div className={Styles.header_info_text}>
						<h1>{form?.title || ''}</h1>
						<p>{form?.description || ''}</p>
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
					<h1>{lang.answers.list}</h1>
				</div>
				<table cellSpacing='0'>
					<thead>
						<tr>
							<th style={{ borderTopLeftRadius: '5px', borderBottomLeftRadius: '5px' }}>#</th>
							<th>{lang.answers.send}</th>
							<th>{lang.answers.state}</th>
							<th style={{ borderTopRightRadius: '5px', borderBottomRightRadius: '5px' }}>
								{lang.answers.actions}
							</th>
						</tr>
					</thead>
					{answers
						? answers.data.map((answer: any, index: number) => {
								console.log('ANSWER', answer)
								return (
									<tr key={index}>
										<td>{index + 1}</td>
										<td>
											{answers.dates.length > 0
												? parseDate(answers.dates[index]).toLocaleString('en-GB')
												: ''}
										</td>
										<td>
											{answers.states
												? answers.states[index]
													? 'Confirmado'
													: 'Cancelado'
												: 'No leido'}
										</td>
										<td>
											<Visibility
												style={{
													height: '20px',
													width: '20px',
													marginRight: '5px',
													color: '#3C3C3C',
												}}
												onClick={showAnswers(answer)}
											/>
											<Delete style={{ height: '20px', width: '20px', color: '#3C3C3C' }} />
										</td>
									</tr>
								)
						  })
						: ''}
				</table>
			</div>
		</div>
	)
}

export default Answers
