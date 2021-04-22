// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './Forms.module.scss'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import { readFormSchema } from 'Utils/Forms'

// LENGUAJE
import { useAnonymous, useStrings } from 'Hooks/Context'

// MATERIAL UI
import { Create } from '@material-ui/icons'

// IMAGENES
import Logo from 'Assets/brand/logo.png'

// HISTORY
import { useHistory } from 'react-router-dom'
import ROUTES from 'Env/Routes'
import { useUser } from 'Hooks/Context'
import { RouteComponentProps } from 'react-router-dom'
import { CircularProgress } from '@material-ui/core'
import { useBusinessLoader } from 'Hooks/Business'

// COMPONENTE
const Visitor = (props: RouteComponentProps) => {
	const [stateForm, setStateForms] = useState<Form[]>([])
	const [company, setCompany] = useState<Business | undefined>()
	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
	})
	// LENGUAJE
	const lang = useStrings()

	// HISTORIAL
	const history = useHistory()

	// USUARIO
	const user = useUser()
	const isAnonymous = useAnonymous()

	// COMPANI URL
	// @ts-ignore
	const url = props.match.params.companyURL

	// REDIRECCIONAR A EDITAR EMPRESA
	const redirectEdit = () => {
		history.push(ROUTES.edit)
	}

	// OBTENER LOS FORMULARIOS
	useBusinessLoader(url, setCompany, user !== null || isAnonymous)

	useEffect(() => {
		const config: BackgroundProfile = {}

		// LISTADO DE PROMESAS
		if (company && company.forms && company.id) {
			// transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box
			if (company.background === 'none' && company.backgroundImage) {
				config.backgroundImage = `url(${company.backgroundImage})`
				config.backgroundSize = 'cover'
			} else if (
				company.background &&
				(company.background !== 'none' || company.backgroundImage === 'none')
			) {
				config.background = company.background
			} else {
				config.background =
					'transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box'
			}
			setBackgroundProfile({ ...config })

			const listPromises = company.forms.map((id: string) => {
				return readFormSchema(company.id, id)
			})

			Promise.all(listPromises).then((res: (Form | undefined)[]) => {
				const newList = res.filter((form: Form | undefined) => form !== undefined) as Form[]
				setStateForms(newList)
				console.log(newList, '\n', company.forms)
			})
		}
	}, [company])

	// ABRIR FORMULARIO PUBLICO
	const openForm = (id: string) => () => {
		if (company?.id) {
			const tmpRoute = ROUTES.form.replace(':companyURL', company?.url).replace(':formURL', id)
			history.push(tmpRoute)
		}
	}

	// ENVIAR A LA PAGUINA PRINCIPAL
	const sendHome = () => {
		if (!isAnonymous) history.push(ROUTES.forms)
	}

	return (
		<div
			className={`${Styles.container} ${Styles.background}`}
			style={{ ...backgroundProfile, justifyContent: 'center' }}>
			{company ? (
				<div className={Styles.cont_company}>
					<img src={company?.picture} alt={company?.name} />
					<h1>{company?.name}</h1>
					<p className={Styles.company_description} style={{textAlign: 'center'}}>{company?.category}</p>
					<p style={{ fontSize: '1.2em' }}>{company?.description || ''}</p>
					<section className={Styles.cont_forms}>
						<div className={Styles.slider}>
							{stateForm.map((form: Form, i: number) => {
								if (form.public) {
									return (
										<div
											className={Styles.formCard}
											style={{ backgroundImage: `url(${form.banner})` }}
											key={`formCard_${i}`}
											onClick={openForm(form.url)}>
											<h2>{form.title}</h2>
											<p>{form.description}</p>
										</div>
									)
								} else {
									return ''
								}
							})}
						</div>
					</section>
					{user ? (
						<ButtonFA
							name={lang.visitor.edit}
							background='#1AA5BB2b'
							color='#346898'
							onClick={redirectEdit}
							icon={<Create />}
						/>
					) : (
						''
					)}
				</div>
			) : (
				<div className={Styles.loading}>
					<img src={Logo} alt='Logo' />
					<div className={Styles.splashLoad}>
						{lang.newForm.splash} <CircularProgress />
					</div>
				</div>
			)}
			<div className={Styles.facilito_app} onClick={sendHome}>
				Facilito app ©
			</div>
		</div>
	)
}

export default Visitor
