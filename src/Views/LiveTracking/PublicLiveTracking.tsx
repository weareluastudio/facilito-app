import React, { useState } from 'react'

// ESTILOS
import Styles from './PublicLiveTracking.module.scss'

// ROUTE PROPS
import { RouteComponentProps } from 'react-router-dom'

// HOOKS
import { useFormListenerByURL } from 'Hooks/Form'

import * as QS from 'query-string'
import { useAnswersIndex } from './../../Hooks/Form'
import { Step, StepLabel, Stepper } from '@material-ui/core'
import { useBusinessLoader } from 'Hooks/Business'

// INTERFACE DE URL
interface URLProperties {
	companyURL: string
	formURL: string
}

const PublicLiveTracking: React.FC<RouteComponentProps<URLProperties>> = (
	props: RouteComponentProps<URLProperties>
) => {
	const [form, setForm] = useState<[Form | null, string]>([null, ''])
	const [stateAnswer, setStateAnswer] = useState<[number, { nombre: string; total: string }]>([
		-1,
		{ nombre: '', total: '' },
	])
	const [business, setBusiness] = useState<Business | undefined>(undefined)

	const { companyURL, formURL } = props.match.params

	useFormListenerByURL(companyURL, formURL, setForm)

	useBusinessLoader(companyURL, setBusiness, business === undefined)

	// EJEMPLO DE DATOS TRACKING
	const data = form[0]?.tracking || []

	const index: number = +(QS.parseUrl(props.location.search).query.index || -1)

	useAnswersIndex(setStateAnswer, index, form[0]?.id, form[1])

	// console.log('res:', form[0])
	console.log('Datos empresa:', business)

	return (
		<section className={Styles.container}>
			<div className={Styles.header} style={{ background: form[0]?.background }}>
				<h1>Facilito Order Tracking</h1>

				<div className={Styles.cont_info_header}>
					<div className={Styles.cont_img}>
						<img
							src={
								business?.picture ||
								'https://i.pinimg.com/564x/ff/f8/fa/fff8fa9d1f73a77b82c3d437d00cfe70.jpg'
							}
							alt='Logo company'
						/>
					</div>
					<p>
						Conoce el estado de su pedido, desde el momento en que se realiza hasta el momento en
						que sale de nuestra tienda para su entrega o está listo para ser recogido.
					</p>
					<div className={Styles.cont_info_personal}>
						<h3>Nombre: {stateAnswer[1].nombre}</h3>
						<h3>Total: {stateAnswer[1].total}</h3>
					</div>
				</div>
			</div>
			<div className={Styles.cont_live}>
				<Stepper activeStep={stateAnswer[0] + 1} alternativeLabel className={Styles.stepper}>
					{data.map((dat_: { name: string; color?: string }, index: number) => {
						return (
							<Step key={`${dat_}_${index}`}>
								<StepLabel>{dat_.name}</StepLabel>
							</Step>
						)
					})}
				</Stepper>
			</div>
		</section>
	)
}

export default PublicLiveTracking
