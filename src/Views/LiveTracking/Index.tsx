// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './Index.module.scss'

// HOOKS
import { useCompany } from 'Hooks/Context'
import { useForms } from 'Hooks/Form'

// COMPONENTES

// ICONOS
import Business from '@material-ui/icons/Business'

const Index = () => {
	// ESTADO
	const [listForms, setListForms] = useState<FormInterface>({
		forms: [],
		answers: [],
	})

	// COMPANY
	const company = useCompany()

	// OBTENER FORMULARIOS
	useForms(setListForms, company?.id)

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
				</div>
			</section>
			<div className={Styles.div_center}>
				<h1>Live Tracking</h1>
				<p>Como funciona? Elige un formulario y seteale los estados del Live Tracking que deseas</p>
			</div>
			<section className={Styles.make_forms}>
				<div className={Styles.make_forms_titles}>
					<h1>Elige un formulario</h1>
				</div>
				<div className={Styles.make_forms_view}>
					<div style={{ width: '60px' }} />
					{listForms.forms.map((form: Form, key: number) => {
						return (
							<div key={key} className={Styles.form_unit}>
								<h1>{form.title}</h1>
							</div>
						)
					})}
				</div>
			</section>
		</div>
	)
}

export default Index
