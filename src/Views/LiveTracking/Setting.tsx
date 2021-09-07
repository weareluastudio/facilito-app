// REACT
import React, { useState, useEffect } from 'react'

// ESTILOS
import Styles from './Setting.module.scss'

// HOOKS
import { useCompany, useStrings } from 'Hooks/Context'

// COMPONENTES
import InputForm from 'Components/InputForm/InputForm'

// ICONOS
import Business from '@material-ui/icons/Business'
// import { useHistory } from 'react-router-dom'
import { Clear, Save } from '@material-ui/icons'
import { Add } from '@material-ui/icons'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import saveFormSchema from 'Utils/Forms'
import { RouteComponentProps } from 'react-router-dom'
import useFormSchema from 'Hooks/Form'

const Setting: React.FC<RouteComponentProps> = (props: RouteComponentProps) => {
	// ESTADO
	const [states, setStates] = useState<{ name: string; color?: string }[]>([])
	const [form, setForm] = useState<Form | undefined>(undefined)
	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
	})

	// COMPANY
	const company = useCompany()
	const lang = useStrings()
	//@ts-ignore
	useFormSchema(props.match.params.formID, setForm, true, company?.id)

	// SETEAR COLOR O IMAGEN
	useEffect(() => {
		const config: BackgroundProfile = {}
		if (company) {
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
		}
	}, [company])

	useEffect(() => {
		setStates(form?.tracking || [])
	}, [form])

	// COMPUTAR LOS DATOS
	const computeDataOptional = (e: any, key1: number) => {
		let val: any = ''
		val = e.target.value

		setStates((state) => {
			state[key1].name = val
			return state
		})
	}

	// ANADIR UN NUEVO OPCIONAL
	const setNewOptional = (i?: number | undefined) => () => {
		const tmp = [...states]

		// Evaluar si hay mas de 5 arrays
		if (states.length <= 4) {
			if (i !== undefined) {
				tmp.splice(i + 1, 0, { name: '' })
			} else {
				tmp.push({ name: '' })
			}
		}
		setStates([...tmp])
	}

	// ELIMINAR UN OPCIONAL
	const unsetOptional = (key: string) => () => {
		const tmp = [...states]
		const opTmp: { name: string; color?: string }[] = tmp.filter(
			(e: { name: string; color?: string }, index: number) => {
				return `${e.name}_${index}` !== key
			}
		)

		setStates([...opTmp])
	}

	// GUARDAR LOS DATOS DEL TRACKING
	const saveDataTracking = () => {
		window.Alert({
			title: 'Deseas guardar el Live-Tracking?',
			body: 'Los datos se guardaron con exito',
			type: 'confirm',
			onConfirm: () => {
				if (company && company.id)
					//@ts-ignore
					saveFormSchema(company?.id, { tracking: states, id: props.match.params.formID })
			},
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
				</div>
				<ButtonFA
					name={lang.create_product.save}
					icon={<Save />}
					onClick={saveDataTracking}
					color='#346898'
					background='#FFFFFF'
					border='3px solid #346898'
				/>
			</section>
			<section className={Styles.body}>
				<h1 style={{marginBottom: '8px'}}>Configura tu Order Tracking</h1>
				<p>Aqui podras configurar el Order Tracking para las respuestas de este formulario</p>
				<div className={Styles.header_options}>
					<p>Añade los estados de tú order traking ( puedes agregar hasta 5 )</p>
					<div className={Styles.button_save} onClick={setNewOptional()}>
						<Add />
						Agregar 
					</div>
				</div>
				<div className={Styles.body_cont_tacking}>
					{states.map((state: { name: string; color?: string }, i: number) => {
						return (
							<div className={Styles.tracking_option} key={`${state.name}_${i}`}>
								<div className={Styles.cont_data}>
									<div className={Styles.indice}>
										<h1>{i + 1}</h1>
									</div>
									<InputForm
										name='Nombre'
										placeholder='Nombre del stado'
										onChange={(e: any) => computeDataOptional(e, i)}
										width='80%'
										defaultValue={state.name}
										marginBottom='5px'
									/>
								</div>
								<div className={Styles.cont_buttons}>
									<div
										className={Styles.button_delete}
										onClick={unsetOptional(`${state.name}_${i}`)}>
										<Clear />
									</div>
								</div>
							</div>
						)
					})}
				</div>
			</section>
			<div className={Styles.footer} />
		</div>
	)
}

export default Setting
