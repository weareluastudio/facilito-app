// REACT
import React, { useEffect, useState } from 'react'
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
	Print,
} from '@material-ui/icons'

import { useAnswers } from 'Hooks/Form'
import { useCompany, useStrings } from 'Hooks/Context'
import { RouteComponentProps } from 'react-router-dom'
import ShowAnswer from 'Components/ShowAnswer/ShowAnswer'
import useFormSchema from 'Hooks/Form'
import { orderAnswers, parseDate, printHTML, hourToString } from 'Utils/Tools'
import { deleteAnswer } from 'Utils/Answers'
import CustomLiveTracking from 'Components/CustomLiveTracking/CustomLiveTracking'

// TAMAñO DE LA PANTALLA
const windowWidth = window.innerWidth * 0.82
const windowHeight = window.innerHeight * 0.3

// COMPONENTE
const Answers = (props: RouteComponentProps) => {
	// RESPUESTAS
	const [answers, setAnswers] = useState<FormAnswer | null>(null)
	const [form, setForm] = useState<Form | undefined>()
	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
	})

	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// EMPRESA
	const company = useCompany()

	// COLOCAR IMAGEN O COLOR
	useEffect(() => {
		const config: BackgroundProfile = {}
		if (company) {
			// transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box
			if (company.background === 'none' && company.backgroundImage) {
				config.backgroundImage = `url(${company.backgroundImage})`
				config.backgroundSize = 'cover'
			} else if (company.backgroundImage === 'none' && company.background) {
				config.background = company.background
			}
			setBackgroundProfile({ ...config })
		}
	}, [company])

	// ID
	// @ts-ignore
	const id = props.match.params.formID

	// ABRIR MENU
	const handleOpenMenu = (index: number, step: number) => () => {
		window.Alert({
			title: '',
			body: '',
			type: 'confirm',
			customElements: (
				<CustomLiveTracking
					tracking={form?.tracking}
					index={index}
					step={step}
					formId={id}
					companyID={company?.id}
				/>
			),
			onHide: () => window.hideAlert(),
		})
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

	// DELETE ANSWER
	const confirmDeleteAnswer = (index: number) => () => {
		window.Alert({
			title: 'Eliminar respuesta',
			body: 'Esta respuesta se eliminara de forma permanete',
			type: 'confirm',
			onConfirm: () => {
				deleteAnswer(index, form?.id, company?.id).then((res: any) => {
					console.log('Se resolvio,', res)
				})
			},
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
		<div className={Styles.container}>
			<section className={Styles.header} style={backgroundProfile}>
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
							name={lang.create_product.back}
							icon={<KeyboardBackspace />}
							color='#FFFFFF'
							background='#F0F0F01a'
							onClick={backRuta}></ButtonFA>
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
											{form?.tracking
												? form?.tracking[
														typeof answers.states[index] === 'string' ? 0 : answers.states[index]
												  ].name
												: ''}
										</p>
										<div className={Styles.cont_actions}>
											<Visibility
												style={{
													height: '20px',
													width: '20px',
													marginRight: '5px',
													color: '#3C3C3C',
													cursor: 'pointer',
												}}
												onClick={showAnswers(answers.data[index])}
											/>
											<div onClick={confirmDeleteAnswer(index)}>
												<Delete
													style={{
														height: '20px',
														width: '20px',
														color: '#3C3C3C',
														cursor: 'pointer',
													}}
												/>
											</div>
											<Print
												onClick={printAnswer(answers.data[index])}
												style={{
													marginBottom: '0',
													height: '20px',
													width: '20px',
													color: '#3C3C3C',
													cursor: 'pointer',
												}}
											/>
											<div
												onClick={handleOpenMenu(
													index,
													typeof answers.states[index] === 'string' ? 0 : answers.states[index]
												)}>
												<Settings
													style={{
														height: '20px',
														width: '20px',
														marginRight: '5px',
														color: '#3C3C3C',
														cursor: 'pointer',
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
												<div
													onClick={handleOpenMenu(
														index,
														typeof answers.states[index] === 'string' ? 0 : answers.states[index]
													)}>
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
