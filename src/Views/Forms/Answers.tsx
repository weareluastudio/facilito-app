// REACT
import React, { useState, useRef } from 'react'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// ESTILOS
import Styles from './Forms.module.scss'

// REACT WINDOW
import { FixedSizeList as List } from 'react-window'

// LENGUAJE
import { useHistory } from 'react-router-dom'

// MATERIAL UI
import { Delete, KeyboardBackspace, SaveAlt, ViewList, Visibility } from '@material-ui/icons'

import { useAnswers } from 'Hooks/Form'
import { useCompany, useStrings } from 'Hooks/Context'
import { RouteComponentProps } from 'react-router-dom'
import ShowAnswer from 'Components/ShowAnswer/ShowAnswer'
import useFormSchema from 'Hooks/Form'
import { parseDate } from 'Utils/Tools'
// import { updateAnswerState } from 'Utils/Forms'

// TAMAñO DE LA PANTALLA
const windowWidth = window.innerWidth * 0.82

// COMPONENTE
const Answers = (props: RouteComponentProps) => {
	const [answers, setAnswers] = useState<FormAnswer | null>(null)
	const [form, setForm] = useState<Form | undefined>()

	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// EMPRESA
	const company = useCompany()

	// REFERENCIA
	const list = useRef<HTMLElement | null>(null)

	// ID
	// @ts-ignore
	const id = props.match.params.formID

	// FORMULARIO
	useFormSchema(id, setForm, true, company?.id)

	//  RESPUESTAS
	useAnswers(id, setAnswers, company?.id)

	// REGRESAR AL INICIO
	const backRuta = () => history.goBack()

	// BORRAR RESPUESTAS
	// const updateAnswer = (index: number, state: FormAnswerState) => () =>
	// 	updateAnswerState(index, state, company?.id)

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
			<section
				className={Styles.header}
				style={{
					background:
						company && company.background
							? company.background
							: 'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
				}}>
				<div className={Styles.header_info}>
					<img src={company?.picture || ''} alt={company?.name || ''} />
					<div className={Styles.header_info_text}>
						<h1>{form?.title || ''}</h1>
						<p>{form?.description || ''}</p>
					</div>
					<ButtonFA
						name={lang.create_product.back}
						icon={<KeyboardBackspace />}
						color='#FFFFFF'
						background='#F0F0F01a'
						onClick={backRuta}></ButtonFA>
				</div>
				<ButtonFA
					name={lang.answers.download_data}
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
				<ul className={Styles.ul_header}>
					<li className={Styles.list_top_header}>
						<p>#</p>
						<p>{lang.answers.name}</p>
						<p>{lang.answers.send}</p>
						<p>{lang.answers.state}</p>
						<p>{lang.answers.actions}</p>
					</li>
				</ul>
				<ul className={Styles.ul_data}>
					{answers ? (
						<List
							height={200}
							itemCount={answers ? answers.data.length : 0}
							itemSize={50}
							width={windowWidth}
							innerRef={list}>
							{({ index, style }) => {
								return (
									<li key={index} style={style} className={Styles.data_answer}>
										<p>{index + 1}</p>
										<p>{answers.data[index].personal_name_0.answer}</p>
										<p>
											{answers.dates.length > 0
												? parseDate(answers.dates[index]).toLocaleString('en-GB')
												: ''}
										</p>
										<p>
											{answers.states
												? answers.states[index] === 'new'
													? 'Pendiente'
													: answers.states[index] === 'canceled'
													? 'Cancelado'
													: 'Confirmado'
												: 'Pendiente'}
										</p>
										<div className={Styles.cont_actions}>
											<Visibility
												style={{
													height: '20px',
													width: '20px',
													marginRight: '5px',
													color: '#3C3C3C',
												}}
												onClick={showAnswers(answers.data[index])}
											/>
											<Delete style={{ height: '20px', width: '20px', color: '#3C3C3C' }} />
										</div>
									</li>
								)
							}}
						</List>
					) : (
						''
					)}
				</ul>
			</div>
		</div>
	)
}

export default Answers
