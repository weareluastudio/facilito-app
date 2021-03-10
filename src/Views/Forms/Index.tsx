// REACT
import React, { useState, useCallback, useRef, MutableRefObject } from 'react'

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
import { parseDate } from 'Utils/Tools'
import { usePush } from 'Hooks/FCM'

// ESTADO PARA LAS RESPUESTAS MES A MES
const dateToday = new Date()
dateToday.setDate(1)
const localDate = dateToday.toLocaleDateString('en-GB')
dateToday.setMonth(dateToday.getMonth() + 1)
const localMonth = dateToday.toLocaleDateString('en-GB')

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

	// REFERENCIA DE FORMULARIOS
	const refForms: MutableRefObject<Form[]> = useRef<Form[]>([])

	// OBTENER EL LISTADO DE FORMULARIOS
	useForms(setListForms, company?.id)
	usePush(company?.id)
	refForms.current = listForms.forms

	const optionsSelect = [
		{ name: 'De más antiguos a más recientes', value: 0 },
		{ name: 'De más recientes a más antiguos', value: 1 },
	]

	// FILTRO DE FORMULARIOS
	const changeFilterForms = (e: any) => {
		switch (e.target.value) {
			case '0':
				console.log('De mas antiguos a mas recientes', refForms)
				break
			case '1':
				console.log('De mas recientes a mas antiguos', refForms)
				break
			default:
				break
		}
	}

	// ENVIAR A VISITOR
	const sendVisitor = () => {
		history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
	}

	// OBTENER LAS RESPUESTAS DEL MES
	const computeAnswers = useCallback(() => {
		const data = new Date()
		const mes = data.getMonth()
		const forms: any = listForms.answers
			.map((form: FormAnswer) => form?.dates)
			.filter(Boolean)
			.flat()
		let answers: any = []
		answers = forms.filter((ans: any) => {
			const date = parseDate(ans)
			if (date.getMonth() === mes) return ans
			return null
		})

		return answers
	}, [listForms])
	computeAnswers()

	// BORRAR FORMULARIO
	const deleteForm = (fIndex: number) => () => {
		setListForms((prevForms: FormInterface) => {
			const tmpForms = { ...prevForms }
			const newForms = prevForms.forms.filter((_form, index: number) => index !== fIndex)
			const newAns = prevForms.answers.filter((_form, index: number) => index !== fIndex)
			tmpForms.forms = newForms
			tmpForms.answers = newAns
			return tmpForms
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
					{!company?.picture ? <Business /> : <img src={company?.picture} alt={company?.name} />}
					<div className={Styles.header_info_text}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
					<ButtonFA
						name={lang.form_edit.view_visitor}
						icon={<Visibility />}
						onClick={sendVisitor}
						color='#FFFFFF'
						background='#F0F0F01a'
					/>
				</div>
				<Summary
					period={[localDate, localMonth]}
					qualification={[computeAnswers().length, computeAnswers().length]}
				/>
			</section>
			<div className={Styles.div_center}>
				<div className={Styles.center_info}>
					<h1>{lang.forms.forms}</h1>
					<p>{`${listForms.forms.length} ${lang.forms['forms-desc']} ${company?.name}`}</p>
				</div>
				<SelectFA
					options={optionsSelect}
					onChange={changeFilterForms}
					width='355px'
					background='#F0F0F0'
				/>
			</div>
			<section className={Styles.make_forms}>
				<div className={Styles.make_forms_titles}>
					<h1 style={{ fontWeight: 'normal' }}>{lang.forms['create-form']}</h1>
					<h1>{lang.forms.form_recent}</h1>
				</div>
				<div className={Styles.make_forms_view}>
					<CreateForm />
					<div style={{ width: '60px' }} />
					{listForms.forms.map((form: Form, key: number) => {
						return (
							<FormViewResults
								key={key}
								id={form.id}
								onDelete={deleteForm(key)}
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
