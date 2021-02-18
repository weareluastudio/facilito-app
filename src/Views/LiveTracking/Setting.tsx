// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './Setting.module.scss'

// HOOKS
import { useCompany } from 'Hooks/Context'

// RUTAS
import ROUTES from 'Env/Routes'

// COMPONENTES
import InputForm from 'Components/InputForm/InputForm'

// ICONOS
import Business from '@material-ui/icons/Business'
import { useHistory } from 'react-router-dom'
import { Clear } from '@material-ui/icons'
import { Add } from '@material-ui/icons'

const Setting = () => {
	// ESTADO
	const [states, setStates] = useState<LiveTrackingOption[]>([])

	// COMPANY
	const company = useCompany()

	// HISTORY
	const history = useHistory()

	useEffect(() => {
		console.log(ROUTES.settingLiveTracking, history.location.pathname)
	})

	// COMPUTAR LOS DATOS DE LOS OPCIONALES EXTRAS
	const computeDataOptional = (e: any, type: 'name', key1: number) => {
		let val: any = ''
		val = e.target.value

		switch (type) {
			case 'name':
				setStates((state) => {
					state[key1].name = val
					return state
				})
				break
		}
	}

	// ANADIR UN NUEVO OPCIONAL
	const setNewOptional = (i?: number | undefined) => () => {
		const tmp = [...states]

		// Evaluar si hay mas de 5 arrays
		if (states.length <= 4) {
			if (i !== undefined) {
				tmp.splice(i + 1, 0, { name: '', state: false })
				console.log('viene?', i, tmp)
			} else {
				tmp.push({ name: '', state: false })
			}
		}
		setStates([...tmp])
	}

	// ELIMINAR UN OPCIONAL
	const unsetOptional = (key: string) => () => {
		const tmp = [...states]
		const opTmp: LiveTrackingOption[] = tmp.filter((e: LiveTrackingOption, index: number) => {
			return `${e.name}_${index}` !== key
		})

		setStates([...opTmp])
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
				</div>
			</section>
			<section className={Styles.body}>
				<h1>Configura tu live tracking</h1>
				<p>Aqui podras configurar el livetracking para las respuestas de este formulario</p>
				<div className={Styles.header_options}>
					<p>Agrega estados ( maximo 5 )</p>
					<div className={Styles.button_save} onClick={setNewOptional()}>
						<Add />
					</div>
				</div>
				<div className={Styles.body_cont_tacking}>
					{states.map((state: LiveTrackingOption, i: number) => {
						return (
							<div className={Styles.tracking_option} key={`${state.name}_${i}`}>
								<div className={Styles.cont_data}>
									<div className={Styles.indice}>
										<h1>{i + 1}</h1>
									</div>
									<InputForm
										name='Nombre'
										placeholder='Nombre del stado'
										onChange={(e: any) => computeDataOptional(e, 'name', i)}
										width='40%'
										defaultValue={state.name}
									/>
								</div>
								<div className={Styles.cont_buttons}>
									<div className={Styles.button_save} onClick={setNewOptional(i)}>
										<Add />
									</div>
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
