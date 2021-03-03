// REACT
import React, { useState, MouseEvent, useRef } from 'react'
import { renderToString } from 'react-dom/server'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// ESTILOS
import Styles from './Forms.module.scss'

// REACT WINDOW
import { FixedSizeList as List } from 'react-window'

// LENGUAJE
import { useHistory } from 'react-router-dom'

import { CSVLink } from 'react-csv'

// MATERIAL UI
import {
	Delete,
	KeyboardBackspace,
	ViewList,
	Visibility,
	Settings,
	GetApp,
	Print,
} from '@material-ui/icons'

import { useAnswers } from 'Hooks/Form'
import { useCompany, useStrings } from 'Hooks/Context'
import { RouteComponentProps } from 'react-router-dom'
import ShowAnswer from 'Components/ShowAnswer/ShowAnswer'
import useFormSchema from 'Hooks/Form'
import { orderAnswers, parseDate, printHTML, hourToString } from 'Utils/Tools'
import { updateAnswerState } from 'Utils/Answers'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'

// TAMAñO DE LA PANTALLA
const windowWidth = window.innerWidth * 0.82
const windowHeight = window.innerHeight * 0.3

// COMPONENTE
const Answers = (props: RouteComponentProps) => {
	// RESPUESTAS
	const [answers, setAnswers] = useState<FormAnswer | null>(null)
	const [form, setForm] = useState<Form | undefined>()

	// MENU
	const [menuAnchor, setMenuAnchor] = useState<[boolean, number]>([false, 0])

	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// EMPRESA
	const company = useCompany()

	// REFERENCIAS
	const cursorRef: React.RefObject<HTMLDivElement> = useRef(null)

	// ID
	// @ts-ignore
	const id = props.match.params.formID

	// CERRAR MENU
	const handleCloseMenu = () =>
		setMenuAnchor((prevAnchor: [boolean, number]) => [false, prevAnchor[1]])

	// ABRIR MENU
	const handleOpenMenu = (index: number) => (ev: MouseEvent<HTMLElement>) => {
		const rect = ev?.currentTarget.getBoundingClientRect()
		if (cursorRef.current) {
			cursorRef.current.style.top = rect.top + 'px'
			cursorRef.current.style.left = rect.left + 'px'
		}
		setMenuAnchor([true, index])
	}

	// BORRAR RESPUESTAS
	const updateAnswer = (index: number, state: FormAnswerState) =>
		updateAnswerState(index, state, form?.id, company?.id)

	// CAMBIAR ESTADO
	const handleMenuState = (answerState: FormAnswerState) => () => {
		updateAnswer(menuAnchor[1], answerState)
		handleCloseMenu()
	}

	// FORMULARIO
	useFormSchema(id, setForm, true, company?.id)

	//  RESPUESTAS
	useAnswers(id, setAnswers, company?.id)

	// REGRESAR AL INICIO
	const backRuta = () => history.goBack()

	// MOSTRAR RESPUESTAS
	const showAnswers = (answer: any) => () => {
		window.Alert({
			title: 'Respuestas',
			body: '',
			type: 'confirm',
			customElements: <ShowAnswer answer={answer} components={form?.components || []} />,
		})
	}

	// IMPRIMIR
	const printAnswer = (answer: any) => () => {
		const html: string = renderToString(
			<ShowAnswer answer={answer} components={form?.components || []} />
		)
		printHTML(html)
	}

	// DATOS A CSV
	const getCustomData = () => {
		const ans =
			answers?.data
				.map((ans: any, index: number) => {
					const ansDate: Date = parseDate(answers.dates[index])
					const composedAns = [
						{
							quest: lang.answers.date,
							answer: ansDate.toLocaleDateString('en-GB') + ', ' + hourToString(ansDate),
						},
						...orderAnswers(form?.components || [], ans, true),
					]
					if (index === 0) return composedAns
					else return [{ quest: '', answer: '' }, ...composedAns]
				})
				.flat() || []
		return ans
	}

	return (
		<>
			<div style={{ pointerEvents: 'none', position: 'absolute' }} ref={cursorRef} />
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

					<CSVLink
						// @ts-ignore
						data={getCustomData()}
						filename={form?.title}
						headers={[
							{ label: lang.answers.label[0], key: 'quest' },
							{ label: lang.answers.label[1], key: 'answer' },
						]}>
						<div className={Styles.cont_buttons} style={{ justifyContent: 'flex-end' }}>
							<ButtonFA
								name='Descargar datos'
								icon={<GetApp />}
								color='#FFFFFF'
								background='#F0F0F01a'
							/>
						</div>
					</CSVLink>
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
								height={windowHeight}
								itemCount={answers ? answers.data.length : 0}
								itemSize={50}
								width={windowWidth}>
								{({ index, style }) => {
									return (
										<li style={style} key={index} className={Styles.data_answer}>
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
												<Print
													onClick={printAnswer(answers.data[index])}
													style={{
														marginBottom: '0',
														height: '20px',
														width: '20px',
														color: '#3C3C3C',
													}}
												/>
												<div onClick={handleOpenMenu(index)}>
													<Settings
														style={{
															marginBottom: '-5px',
															height: '20px',
															width: '20px',
															color: '#3C3C3C',
														}}
													/>
												</div>
											</div>
										</li>
									)
								}}
							</List>
						) : (
							''
						)}
					</ul>
					<Menu
						id='answer-state'
						anchorEl={cursorRef.current}
						keepMounted
						open={menuAnchor[0]}
						onClose={handleCloseMenu}
						getContentAnchorEl={null}
						anchorOrigin={{
							vertical: 'top',
							horizontal: 'right',
						}}>
						<MenuItem onClick={handleMenuState('new')}>Pendiente</MenuItem>
						<MenuItem onClick={handleMenuState('confirmed')}>Confirmado</MenuItem>
						<MenuItem onClick={handleMenuState('canceled')}>Cancelado</MenuItem>
					</Menu>
				</div>
			</div>
		</>
	)
}

export default Answers
