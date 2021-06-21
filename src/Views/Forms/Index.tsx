// REACT
import React, {
	useState,
	useCallback,
	useRef,
	MutableRefObject,
	useEffect,
	ChangeEvent,
} from 'react'

// COMPONENTES
import FormViewResults from 'Components/CreateForm/FormViewResult'
import SelectFA from 'Components/ButtonFacilito/SelectFacilito'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import CreateForm from 'Components/CreateForm/CreateForm'
// import Summary from 'Components/Summary/Summary'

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
import { Add } from '@material-ui/icons'

// HOOKS
import { useForms } from 'Hooks/Form'
import { usePush } from 'Hooks/FCM'
import { parseDate } from 'Utils/Tools'
import { readTemplates } from 'Utils/Forms'
import { TextField } from '@material-ui/core'
import saveFormSchema from 'Utils/Forms'
import { useUser } from 'Hooks/Context'
import { stringToUrl } from './../../Utils/Tools'

// ESTADO PARA LAS RESPUESTAS MES A MES
const dateToday = new Date()
dateToday.setDate(1)
// const localDate = dateToday.toLocaleDateString('en-GB')
dateToday.setMonth(dateToday.getMonth() + 1)
// const localMonth = dateToday.toLocaleDateString('en-GB')

// COMPONENTE
const Index = () => {
	// ESTADO
	const [listForms, setListForms] = useState<FormInterface>({
		forms: [],
		answers: [],
	})
	const [stateFilter, setStateFilter] = useState<string | null>(null)
	const [templates, setTemplates] = useState<any>([])
	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
	})

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()
	const user = useUser()

	// REFERENCIA DE FORMULARIOS
	const refForms: MutableRefObject<Form[]> = useRef<Form[]>([])

	// OBTENER EL LISTADO DE FORMULARIOS
	useForms(setListForms, company?.id)
	usePush(company?.id)
	refForms.current = listForms.forms

	useEffect(() => {
		readTemplates().then((res) => {
			setTemplates([...res])
			console.log('res', res)
		})
		const config: BackgroundProfile = {}
		if (company) {
			// transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box
			if (
				(company.background || company.background === 'none') &&
				company.backgroundImage &&
				company.backgroundImage !== 'none'
			) {
				config.backgroundImage = `url(${company.backgroundImage})`
				config.backgroundSize = 'cover'
			} else if (
				company.background &&
				(company.background !== 'none' ||
					(company.backgroundImage && company.backgroundImage === 'none'))
			) {
				config.background = company.background
			} else {
				config.background =
					'transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box'
			}
			setBackgroundProfile({ ...config })
		}
		console.log('Company:', company)
	}, [company])

	const optionsSelect = [
		{ name: lang.forms.old_recent, value: 0 },
		{ name: lang.forms.recent_old, value: 1 },
	]

	// LocalStorage
	useEffect(() => {
		const local = window.localStorage.getItem('filterForm')
		let temp: Form[] = []

		setTimeout(() => {
			if (local !== null) {
				switch (local) {
					case '0':
						temp = refForms.current.sort((a: any, b: any) => {
							if (a.title > b.title) {
								return 1
							}
							if (a.title < b.title) {
								return -1
							}
							return 0
						})
						setListForms((state) => ({ forms: [...temp], answers: state.answers.reverse() }))
						setStateFilter('0')
						break
					case '1':
						temp = refForms.current.sort((a: any, b: any) => {
							if (a.title < b.title) {
								return 1
							}
							if (a.title > b.title) {
								return -1
							}
							return 0
						})
						setListForms((state) => ({ forms: [...temp], answers: state.answers.reverse() }))
						setStateFilter('1')
						break
				}
			} else {
				setStateFilter('0')
			}
		}, 1000)
		console.log('ejecucion')
	}, [])

	// FILTRO DE FORMULARIOS
	const changeFilterForms = (e: any) => {
		let temp: Form[] = []
		switch (e.target.value) {
			case '0':
				temp = refForms.current.sort((a: any, b: any) => {
					if (a.title > b.title) {
						return 1
					}
					if (a.title < b.title) {
						return -1
					}
					return 0
				})
				setListForms({ forms: [...temp], answers: listForms.answers })
				window.localStorage.setItem('filterForm', '0')
				console.log(listForms)
				break
			case '1':
				temp = refForms.current.sort((a: any, b: any) => {
					if (a.title < b.title) {
						return 1
					}
					if (a.title > b.title) {
						return -1
					}
					return 0
				})
				setListForms({ forms: [...temp], answers: listForms.answers })
				window.localStorage.setItem('filterForm', '1')
				console.log(listForms)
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
			.map((form: FormAnswer | undefined) => form?.dates)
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

	// CERRAR
	const deleteForm = (index: number) => () => {
		setListForms((prevList: FormInterface) => {
			const tmpForms = prevList.forms.filter((_f, fIndex: number) => fIndex !== index)
			const tmpAnswers = prevList.answers.filter((_f, fIndex: number) => fIndex !== index)
			return { forms: tmpForms, answers: tmpAnswers }
		})
	}

	computeAnswers()

	// AGREGAR UN TEMPLATE
	const addWithTemplate = (form: Form) => () => {
		if (!company?.permissions || company.permissions.templates) {
			let titleForm: string = ''

			// MOSTRAR
			window.Alert({
				title: 'Crear formulario con plantilla',
				body: 'Dale un nombre a tu formulario',
				type: 'confirm',
				onConfirm: () => {
					if (company && user) {
						const tmpForm = { ...form }
						tmpForm.company = { user: user.email, url: company.url }
						tmpForm.title = titleForm
						tmpForm.id = tmpForm.url = stringToUrl(titleForm)
						saveFormSchema(company.id, tmpForm).then(() => {
							history.push(ROUTES.newForm.replace(':formID', tmpForm.id))
						})
					}
				},
				customElements: (
					<TextField
						label='Nombre del formulario'
						helperText='No incluyas símbolos ni espacios en blanco'
						fullWidth={true}
						onChange={(e: ChangeEvent<HTMLInputElement>) => (titleForm = e.target.value)}
					/>
				),
			})
		} else
			window.Alert({
				title: 'Ocurrió un error',
				body: 'Actualmente no tienes los permisos necesarios para acceder a esta funcionalidad',
				type: 'error',
			})
	}

	return (
		<div className={Styles.container}>
			<section className={Styles.header} style={backgroundProfile}>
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
						color='#346898'
						background='#FFFFFF'
						border='3px solid #346898'
					/>
				</div>
				{/* <Summary
					period={[localDate, localMonth]}
					qualification={[computeAnswers().length, computeAnswers().length]}
				/> */}
			</section>
			<div className={Styles.div_center}>
				<div className={Styles.center_info}>
					<h1>{lang.forms.forms}</h1>
					<p>{`${listForms.forms.length} ${lang.forms['forms-desc']} ${company?.name}`}</p>
				</div>
				{stateFilter === null ? (
					''
				) : (
					<SelectFA
						options={optionsSelect}
						onChange={changeFilterForms}
						defaultValue={stateFilter}
						width='355px'
						background='#F0F0F0'
					/>
				)}
			</div>
			<section className={Styles.make_forms}>
				<div className={Styles.make_forms_titles}>
					<h1 style={{ fontWeight: 'normal' }}>{lang.forms['create-form']}</h1>
					<h1>Templates</h1>
				</div>
				<div className={Styles.make_forms_view}>
					<div className={Styles.cont_templates}>
						<CreateForm />
						<div style={{ width: '10px' }} />
						<div className={Styles.cont_templates_unit}>
							{templates.map((templ: Form, index: number) => {
								return (
									<div key={index} className={Styles.template}>
										<img src={templ.banner} alt={templ.title} />
										<p>{templ.title}</p>
										<div className={Styles.footer} onClick={addWithTemplate(templ)}>
											<Add />
										</div>
									</div>
								)
							})}
						</div>
					</div>
					<div className={Styles.forms_unit}>
						{listForms.forms.map((form: Form, key: number) => {
							return (
								<FormViewResults
									onDelete={deleteForm(key)}
									key={key}
									id={form.id}
									url={form.url}
									respuestas={listForms.answers[key]?.data.length || 0}
									state={form.public}
									title={form.title}
									metodos={form.answersConnection?.methods}
								/>
							)
						})}{' '}
					</div>
				</div>
			</section>
		</div>
	)
}

export default Index
