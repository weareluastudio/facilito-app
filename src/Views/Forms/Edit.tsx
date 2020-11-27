// REACT
import React from 'react'

// ESTILOS
import Styles from './Forms.module.scss'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// HOOKS
import { useCompany } from 'Hooks/Context'
import Topbar from 'Components/Topbar/Topbar'

// LENGUAJE
import { useStrings } from 'Hooks/Context'
import { Visibility, Image, Palette } from '@material-ui/icons'
import InputForm from 'Components/InputForm/InputForm'
import SelectForm from 'Components/InputForm/SelectForm'
import TextareaForm from 'Components/InputForm/TextareaForm'

// COMPONENTE
const Edit = () => {
	// LENGUAJE
	const lang = useStrings()

	const company = useCompany()

	return (
		<div className={Styles.container}>
			<Topbar search={false} />
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					<img
						src='https://image.freepik.com/vector-gratis/pizza-logo-vector_25327-119.jpg'
						alt={company?.name}
					/>
					<div className={Styles.header_info_text}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
				</div>
				<div className={Styles.cont_buttons}>
					<div style={{ width: '200px' }} />
					<ButtonFA
						name={lang.form_edit.view_visitor}
						icon={<Visibility />}
						color='#FFFFFF'
						background='#f0f0f041'
					/>
					<ButtonFA
						name={lang.form_edit.change_perfil}
						icon={<Image />}
						color='#FFFFFF'
						background='#0a3e8180'
					/>
					<ButtonFA
						name={lang.form_edit.select_tema}
						icon={<Palette />}
						color='#FFFFFF'
						background='#0a3e8180'
					/>
				</div>
			</section>
			<div
				className={Styles.div_center}
				style={{ flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', marginBottom: '36px' }}>
				<h1 style={{ marginBottom: '5px' }}>{lang.form_edit.edit_info}</h1>
				<section className={Styles.edit_info}>
					<InputForm
						name={lang.form_edit.name_business}
						placeholder={company?.name || ''}
						defautlValue={company?.name || ''}
						onChange={''}
						width='47%'
					/>
					<InputForm
						name={`${lang.form_edit.url_business1} (ejemplo: ${company?.name
							.replaceAll(' ', '')
							.toLowerCase()}) ${lang.form_edit.url_business2}`}
						placeholder={company?.name.replaceAll(' ', '').toLowerCase() || ''}
						onChange={''}
						width='50%'
					/>
					<TextareaForm
						name={lang.form_edit.descript_business}
						placeholder={company?.description || ''}
						defautlValue={company?.description}
						onChange={''}
						width='100%'
					/>
					<SelectForm
						name={lang.form_edit.cat_business}
						onChange={''}
						options={[{ name: 'hola', value: 'mundo' }]}
						width='25%'
					/>
				</section>
				<div className={Styles.cont_button}>
					<ButtonFA name={lang.form_edit.saving_business} color='#fff' background='#1AA5BB' />
				</div>
			</div>
		</div>
	)
}

export default Edit
