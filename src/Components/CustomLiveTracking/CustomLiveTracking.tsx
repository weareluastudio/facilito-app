import React, { useState } from 'react'

// ESTILOS
import Styles from './CustomLiveTracking.module.scss'

// MATERIAL UI
import { Step, StepLabel, Stepper } from '@material-ui/core'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// UTILS
import { updateAnswerState } from 'Utils/Answers'

// TOOLS
import { sendMail } from './../../Utils/Tools'

export interface CustomLiveTrackingProps {
	index: number
	formId: string
	step: number
	tracking?: { name: string; color?: string }[]
	companyID?: string
	email?: string
}

const CustomLiveTracking: React.FC<CustomLiveTrackingProps> = (props: CustomLiveTrackingProps) => {
	// STEP
	const [activeStep, setActiveStep] = useState<number>(props.step)
	const [send, setSend] = useState<boolean>(false)

	console.log('Email', props.email)

	const computeAddStep = () => {
		console.log('index', activeStep)
		setSend(true)
		updateAnswerState(props.index, activeStep + 1, props.formId, props.companyID).then(() => {
			sendMail(
				`<body><h1>El estado de tu producto es ${
					props.tracking ? props.tracking[activeStep].name : ''
				}</h1></body>`,
				'Order Tracking',
				props.email
			).then(() => {
				setActiveStep(activeStep + 1)
				setSend(false)
			})
		})
	}

	const computePreStep = () => {
		if (activeStep > 0) {
			console.log('entro pre!')
			setSend(true)
			updateAnswerState(props.index, activeStep - 1, props.formId, props.companyID).then(() => {
				sendMail(
					`<body><h1>Su estado cambio a ${
						props.tracking ? props.tracking[activeStep].name : ''
					}</h1></body>`,
					'Order Tracking',
					props.email
				).then(() => {
					setActiveStep(activeStep - 1)
					setSend(false)
				})
			})
		}
	}

	return (
		<div className={Styles.container}>
			<h1>OrderTracking</h1>
			<p>Actualiza en tiempo real tu order tracking</p>
			<div className={Styles.cont_tracking}>
				<Stepper activeStep={activeStep} alternativeLabel>
					{props.tracking
						? props.tracking.map((val: { name: string; color?: string }) => (
								<Step key={val.name} color='red'>
									<StepLabel>{val.name}</StepLabel>
								</Step>
						  ))
						: ''}
				</Stepper>
				<div className={Styles.cont_button}>
					{props.tracking && activeStep < props.tracking.length ? (
						<div className={Styles.cont_buttons_step}>
							<ButtonFA
								className={Styles.button_send}
								name={send ? 'cargando...' : 'previous'}
								onClick={computePreStep}
								disabled={send}
								background='dodgerblue'
								color='#fff'
							/>
							<div className={Styles.arrow} />
							<ButtonFA
								className={Styles.button_send}
								name={send ? 'cargando...' : 'next'}
								onClick={computeAddStep}
								disabled={send}
								background='dodgerblue'
								color='#fff'
							/>
						</div>
					) : (
						''
					)}
				</div>
			</div>
		</div>
	)
}

export default CustomLiveTracking
