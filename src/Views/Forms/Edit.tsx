// REACT
import React, { useState, useEffect, ChangeEvent, MutableRefObject, useRef } from 'react'

// ESTILOS
import Styles from './Forms.module.scss'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import InputForm from 'Components/InputForm/InputForm'
import SelectForm from 'Components/InputForm/SelectForm'
import TextareaForm from 'Components/InputForm/TextareaForm'
// import Color from 'Components/Color/Color'

// HOOKS
import { useCompany, useLangCode, useSetCompanyCtx } from 'Hooks/Context'

// LENGUAJE
import { useStrings } from 'Hooks/Context'

// ICONOS
import { Visibility, Image, Palette, Business } from '@material-ui/icons'
import Button from '@material-ui/core/Button'
import Print from '@material-ui/icons/Print'

// UTILS
import { updateBusiness } from 'Utils/Business'
import savePicture from 'Utils/Storage'

// RUTAS
import { useHistory } from 'react-router-dom'
import ROUTES from 'Env/Routes'
import SelectTopic from 'Components/SelectTopic/SelectTopic'
import { replaceFormCompanyURL } from 'Utils/Forms'

// COMPONENTE
const Edit = () => {
	// DATOS DE LA EMPRESA
	const [dataBusiness, setDataBusiness] = useState<Business>({
		name: '',
		category: 'Tecnología',
		url: '',
		phone: '',
		badge: 'GTQ',
		id: '',
		lang: 'es',
		gallery: [],
	})
	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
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

	// REFERENCIAS
	const changeCompany: MutableRefObject<boolean> = useRef(false)
	const state: MutableRefObject<string> = useRef('color')

	useEffect(() => {
		const config: BackgroundProfile = {}

		if (company) {
			setDataBusiness(company)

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
	}, [company])

	// FILTRO DE FORMULARIOS
	const datCategory: string[] = ['Monetaria', 'Ahorro', 'Empresarial']
	const dataFilter = datCategory.map((category: string) => {
		return { name: category, value: category }
	})

	// CAMBIAR LA REFERENCIA DE STATE
	const setState = (e: string) => {
		state.current = e
	}

	// CAMBIAR LOS VALORES DE LA EMPRESA
	const changeDataCompany = (data: any, name: string) => {
		const { value } = data.target

		switch (name) {
			case 'name':
				setDataBusiness((prevState) => {
					const tmpState = { ...prevState }
					tmpState.name = value
					return tmpState
				})
				break
			case 'url':
				setDataBusiness((prevState) => {
					const tmpState = { ...prevState }
					tmpState.url = value
					return tmpState
				})
				break
			case 'description':
				setDataBusiness((prevState) => {
					const tmpState = { ...prevState }
					tmpState.description = value
					return tmpState
				})
				break
			case 'filter':
				setDataBusiness((prevState) => {
					const tmpState = { ...prevState }
					tmpState.category = value
					return tmpState
				})
				break
			case 'badge':
				setDataBusiness((prevState) => {
					const tmpState = { ...prevState }
					tmpState.badge = value
					return tmpState
				})
				break
			case 'lang':
				setDataBusiness((prevState) => {
					const tmpState = { ...prevState }
					tmpState.lang = value
					return tmpState
				})
				break
			case 'name_account':
				setDataBusiness((state) => {
					state.nameAccount = value
					return state
				})
				break
			case 'no_account':
				setDataBusiness((state) => {
					state.noAccount = value
					return state
				})
				break
			case 'type_account':
				setDataBusiness((state) => {
					state.typeAccount = value
					return state
				})
				break
			case 'bank':
				setDataBusiness((state) => {
					state.bank = value
					return state
				})
				break
		}
	}

	// ACTUALIZAR LOS DATOS DE LA COMPANIA
	const sendDataBusiness = () => {
		window.Alert({
			title: 'Actualizar información',
			body: '¿Estás seguro qué deseas guardar los cambios?',
			type: 'confirm',
			onConfirm: () => {
				updateBusiness(dataBusiness).then(async () => {
					if (company && dataBusiness.url !== company?.url)
						await replaceFormCompanyURL(company?.id, dataBusiness.url)

					ctx(dataBusiness)
					history.push(ROUTES.visitor.replace(':companyURL', dataBusiness.url || ''))
				})
			},
		})
	}

	// ENVIAR A "VER COMO VISITANTE"
	const sendVisitor = () => {
		if (company?.url) history.push(ROUTES.visitor.replace(':companyURL', company.url))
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
		if (files && files[0] && company?.id) {
			savePicture(files[0], company?.id, `${company?.id}_picture`, 'pictures').then(
				(url: string) => {
					const tmpBusiness = dataBusiness
					tmpBusiness.picture = url
					window.Alert({
						title: 'Actualizar foto de perfil',
						body: '¿Estás seguro qué deseas guardar los cambios?',
						type: 'confirm',
						onConfirm: () => {
							changeCompany.current = true
							updateBusiness(tmpBusiness)
							ctx(dataBusiness)
						},
					})
				}
			)
		}

		e.target.value = ''
	}

	const background = company?.background

	// PERSONALIZACION
	const changeColor = () => {
		window.Alert({
			title: 'Cambia el tema',
			body: 'Puedes elegir entre un color o una imagen',
			type: 'confirm',
			customElements: (
				<SelectTopic
					onBackgroundImage={(e: string) => changeBackgroundImage(e)}
					onBackground={(e: string) => changeBackgroundColor(e)}
					state={state.current}
					setState={(e: string) => {
						setState(e)
					}}
					callback={changeColor}
					colorInitial={
						background ||
						'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box'
					}
				/>
			),
		})
	}

	// CAMBIAR COLOR DE FONDO
	const changeBackgroundColor = (e: string) => {
		const dbtmp = dataBusiness
		dbtmp.backgroundImage = 'none'
		dbtmp.background = e
		const config: BackgroundProfile = {}
		config.background = e
		setBackgroundProfile({ ...config })
		setDataBusiness(dbtmp)
	}

	// CAMBIAR IMAGEN DE FONDO
	const changeBackgroundImage = (e: string) => {
		const config: BackgroundProfile = {}
		config.backgroundImage = `url(${e})`
		config.backgroundSize = 'cover'
		setBackgroundProfile({ ...config })
	}

	useEffect(() => {
		// TIMEOUT
		let timeout: NodeJS.Timeout | null = null
		if (changeCompany.current)
			timeout = setTimeout(() => {
				history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
			}, 500)

		// LIMPIAR
		return () => {
			if (timeout) clearTimeout(timeout)
		}
	}, [company, history])

	return (
		<div className={Styles.container} style={{ paddingBottom: '36px', marginBottom: '50px' }}>
			<section className={Styles.header} style={backgroundProfile}>
				<div className={Styles.header_info}>
					{company?.picture ? <img src={company.picture} alt={dataBusiness.name} /> : <Business />}
					<div className={Styles.header_info_text}>
						<h1>{dataBusiness.name}</h1>
						<p>{dataBusiness.category}</p>
					</div>
				</div>
				<div className={`${Styles.cont_buttons} ${Styles.cont_buttons_edit}`}>
					<div style={{ width: '200px' }} />
					<ButtonFA
						name={lang.form_edit.view_visitor}
						icon={<Visibility />}
						color='#346898'
						background='#FFFFFF'
						border='3px solid #346898'
						onClick={sendVisitor}
						className={Styles.button_edit}
					/>
					<label htmlFor='user_image' className={Styles.button_edit}>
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
						color='#346898'
						background='#FFFFFF'
						border='3px solid #346898'
						onClick={changeColor}
						className={Styles.button_edit}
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
							width='33%'
							defautlValue={company?.category || ''}
							margin='0px 0px 10px 0px'
						/>
					) : (
						''
					)}
					<div className={Styles.cont_impresion}>
						<h1>{lang.settings.print}</h1>
						<Button
							onClick={openPrintService}
							color='primary'
							variant='contained'
							className={Styles.printBtn}>
							<Print />
							{lang.settings.print}
						</Button>
					</div>
				</section>
				<section className={Styles.cont_bancaria}>
					<h1>Información bancaria</h1>
					<div className={Styles.info_bancaria}>
						<InputForm
							name={lang.components.products.shippingLabel}
							placeholder='nombre'
							onChange={(e: any) => changeDataCompany(e, 'name_account')}
							width='45%'
							defaultValue={dataBusiness.nameAccount || ''}
						/>
						<InputForm
							name={lang.settings.no_account}
							placeholder='5027894121'
							onChange={(e: any) => changeDataCompany(e, 'no_account')}
							width='45%'
							defaultValue={dataBusiness.noAccount || ''}
						/>
						<SelectForm
							name={lang.settings.type_account}
							onChange={(e: any) => changeDataCompany(e, 'type_account')}
							options={dataFilter}
							width='45%'
							margin='0px 0px 10px 0px'
							defautlValue={dataBusiness.typeAccount || datCategory[0]}
						/>
						<InputForm
							name={lang.settings.bank}
							onChange={(e: any) => changeDataCompany(e, 'bank')}
							width='45%'
							placeholder={lang.settings.bank}
							defaultValue={dataBusiness.bank || ''}
						/>
					</div>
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
