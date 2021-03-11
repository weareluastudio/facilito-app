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

// INTERFACE DE URL
interface URLProperties {
	companyURL: string
	formURL: string
}

const PublicLiveTracking: React.FC<RouteComponentProps<URLProperties>> = (
	props: RouteComponentProps<URLProperties>
) => {
	const [form, setForm] = useState<[Form | null, string]>([null, ''])
	const [stateAnswer, setStateAnswer] = useState<number>(-1)

	const { companyURL, formURL } = props.match.params

	useFormListenerByURL(companyURL, formURL, setForm)

	// EJEMPLO DE DATOS TRACKING
	const data = form[0]?.tracking || []

	const index: number = +(QS.parseUrl(props.location.search).query.index || -1)

	useAnswersIndex(setStateAnswer, index, form[0]?.id, form[1])

	// console.log('res:', form[0])

	return (
		<section className={Styles.container}>
			<div className={Styles.header} style={{ background: form[0]?.background }}>
				<h1>Facilito Order Tracking</h1>
				<div className={Styles.cont_info_header}></div>
			</div>
			<div className={Styles.cont_live}>
				<Stepper activeStep={stateAnswer + 1} alternativeLabel className={Styles.stepper}>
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
