// REACT
import React, { useState, useEffect, ChangeEvent } from 'react'

// ESTILOS
import Styles from './Forms.module.scss'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// HOOKS
import { useCompany, useLangCode, useSetCompanyCtx } from 'Hooks/Context'

// LENGUAJE
import { useStrings } from 'Hooks/Context'
import { Visibility, Image, Palette, Business } from '@material-ui/icons'
import InputForm from 'Components/InputForm/InputForm'
import SelectForm from 'Components/InputForm/SelectForm'
import TextareaForm from 'Components/InputForm/TextareaForm'
import { updateBusiness } from 'Utils/Business'

// RUTAS
import { useHistory } from 'react-router-dom'
import ROUTES from 'Env/Routes'
import savePicture from 'Utils/Storage'
import Button from '@material-ui/core/Button'
import Print from '@material-ui/icons/Print'
import Color from './../../Components/Color/Color'

// COMPONENTE
const Edit = () => {
	// DATOS DE LA EMPRESA
	const [dataBusiness, setDataBusiness] = useState<Business>({
		name: '',
		category: 'Tecnología',
		url: '',
		phone: '',
		badge: 'Q',
		lang: 'es',
	})

	// COMPANY
	const company = useCompany()

	// HISTORY
	const history = useHistory()

	// LENGUAJE
	const lang = useStrings()
	const langCode = useLangCode()

	// CONTEXT
	const ctx = useSetCompanyCtx()

	useEffect(() => {
		if (company) setDataBusiness(company)
	}, [company, dataBusiness])

	// FILTRO DE FORMULARIOS
	const dataFilter = lang.business.newBrand.category.data!.map((category: string) => {
		return { name: category, value: category }
	})

	// CAMBIAR LOS VALORES DE LA EMPRESA
	const changeDataCompany = (data: any, name: string) => {
		switch (name) {
			case 'name':
				setDataBusiness((state) => {
					state.name = data.target.value
					return state
				})
				break
			case 'url':
				setDataBusiness((state) => {
					state.url = data.target.value
					return state
				})
				break
			case 'description':
				setDataBusiness((state) => {
					state.description = data.target.value
					return state
				})
				break
			case 'filter':
				setDataBusiness((state) => {
					state.category = data.target.value
					return state
				})
				break
			case 'badge':
				setDataBusiness((state) => {
					state.badge = data.target.value
					return state
				})
				break
			case 'lang':
				setDataBusiness((state) => {
					state.lang = data.target.value
					return state
				})
		}
	}

	// ACTUALIZAR LOS DATOS DE LA COMPANIA
	const sendDataBusiness = () => {
		window.Alert({
			title: 'Actualizar información',
			body: '¿Estás seguro qué deseas guardar los cambios?',
			type: 'confirm',
			onConfirm: () => {
				updateBusiness(dataBusiness, company?.url || '').then(() => {
					ctx(dataBusiness)
					history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
				})
			},
		})
	}

	// ENVIAR A "VER COMO VISITANTE"
	const sendVisitor = () => {
		history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
	}

	// SERVICIO DE IMPRESIÓN
	const openPrintService = () => {
		window.postMessage({
			action: 'print',
			data: langCode,
		})
	}

	// CAMBIAR FOTO DE PERFIL
	const saveImagePerfil = (e: ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files
		if (files && files[0] && company?.url) {
			savePicture(files[0], company?.url, `${company?.url}_picture`, 'pictures').then(
				(url: string) => {
					const tmpBusiness = dataBusiness
					tmpBusiness.picture = url
					window.Alert({
						title: 'Actualizar foto de perfil',
						body: '¿Estás seguro qué deseas guardar los cambios?',
						type: 'confirm',
						onConfirm: () => {
							updateBusiness(tmpBusiness, company?.url || '')
							history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
						},
					})
				}
			)
		}

		e.target.value = ''
	}

	// PERSONALIZACION
	const changeColor = () => {
		window.Alert({
			title: 'Personaliza el color',
			body: 'Elige 2 colores y la inclinacion para tu perfil.',
			type: 'confirm',
			customElements: (
				<Color
					onBackground={(e: string) => changeBackgroundColor(e)}
					colorInitial={
						company?.background ||
						'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box'
					}
				/>
			),
		})
	}

	// CAMBIAR COLOR DE FONDO
	const changeBackgroundColor = (e: string) => {
		const dbtmp = dataBusiness
		dbtmp.background = e
		setDataBusiness(dbtmp)
	}

	return (
		<div className={Styles.container} style={{ paddingBottom: '36px', marginBottom: '50px' }}>
			<section
				className={Styles.header}
				style={{
					background:
						dataBusiness.background ||
						'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
				}}>
				<div className={Styles.header_info}>
					{company?.picture ? <img src={company.picture} alt={dataBusiness.name} /> : <Business />}
					<div className={Styles.header_info_text}>
						<h1>{dataBusiness.name}</h1>
						<p>{dataBusiness.category}</p>
					</div>
				</div>
				<div className={Styles.cont_buttons}>
					<div style={{ width: '200px' }} />
					<ButtonFA
						name={lang.form_edit.view_visitor}
						icon={<Visibility />}
						color='#FFFFFF'
						background='#f0f0f041'
						onClick={sendVisitor}
					/>
					<label htmlFor='user_image'>
						<Image style={{ marginRight: '8px' }} />
						{lang.form_edit.change_perfil}
					</label>
					<input
						type='file'
						accept='image/*'
						multiple={false}
						id='user_image'
						style={{ display: 'none' }}
						onChange={saveImagePerfil}
					/>
					<ButtonFA
						name={lang.form_edit.select_tema}
						icon={<Palette />}
						color='#FFFFFF'
						background='#0a3e8180'
						onClick={changeColor}
					/>
				</div>
			</section>
			<div
				className={Styles.div_center}
				style={{
					flexDirection: 'column',
					justifyContent: 'flex-start',
					alignItems: 'flex-start',
					marginBottom: '36px',
				}}>
				<h1 style={{ marginBottom: '5px' }}>{lang.form_edit.edit_info}</h1>
				<section className={Styles.edit_info}>
					<InputForm
						name={lang.form_edit.name_business}
						placeholder={dataBusiness.name || ''}
						defaultValue={dataBusiness.name || ''}
						onChange={(e: any) => changeDataCompany(e, 'name')}
						width='47%'
					/>
					<InputForm
						name={`${lang.form_edit.url_business1} (ejemplo: ${dataBusiness.name
							.replaceAll(' ', '')
							.toLowerCase()}) ${lang.form_edit.url_business2}`}
						placeholder={dataBusiness.name.replaceAll(' ', '').toLowerCase() || ''}
						onChange={(e: any) => changeDataCompany(e, 'url')}
						width='50%'
					/>
					<TextareaForm
						name={lang.form_edit.descript_business}
						placeholder={dataBusiness.description || ''}
						defautlValue={dataBusiness.description}
						onChange={(e: any) => changeDataCompany(e, 'description')}
						width='100%'
					/>
					{company && company.category ? (
						<SelectForm
							name={lang.form_edit.cat_business}
							onChange={(e: any) => changeDataCompany(e, 'filter')}
							options={dataFilter}
							width='25%'
							defautlValue={company?.category || ''}
						/>
					) : (
						''
					)}
					<SelectForm
						name='badge'
						onChange={(e: any) => changeDataCompany(e, 'badge')}
						options={[
							{ value: 'Q', name: 'Quetzales' },
							{ value: '$', name: 'Dolares' },
							{ value: '€', name: 'Euro' },
							{ value: '£', name: 'Libra esterlina' },
						]}
						width='25%'
						defautlValue={company?.badge}
					/>
					<SelectForm
						name='lang'
						onChange={(e: any) => changeDataCompany(e, 'lang')}
						options={[
							{ value: 'es', name: 'Español' },
							{ value: 'en', name: 'Ingles' },
						]}
						width='25%'
						defautlValue={company?.lang}
					/>
					<Button
						onClick={openPrintService}
						color='primary'
						variant='contained'
						className={Styles.printBtn}>
						<Print />
						{lang.settings.print}
					</Button>
				</section>
				<div className={Styles.cont_button}>
					<ButtonFA
						name={lang.form_edit.saving_business}
						color='#fff'
						background='#1AA5BB'
						onClick={sendDataBusiness}
					/>
				</div>
			</div>
		</div>
	)
}

export default Edit
