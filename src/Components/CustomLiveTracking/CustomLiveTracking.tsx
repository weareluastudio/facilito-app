import React, { useState } from 'react'

// ESTILOS
import Styles from './CustomLiveTracking.module.scss'

// MATERIAL UI
import { Step, StepLabel, Stepper } from '@material-ui/core'
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import { updateAnswerState } from 'Utils/Answers'

export interface CustomLiveTrackingProps {
	index: number
	formId: string
	step: number
	tracking?: { name: string; color?: string }[]
	companyID?: string
}

const CustomLiveTracking: React.FC<CustomLiveTrackingProps> = (props: CustomLiveTrackingProps) => {
	// STEP
	const [activeStep, setActiveStep] = useState<number>(props.step + 1)
	const [send, setSend] = useState<boolean>(false)

	const computeAddStep = () => {
		setSend(true)
		updateAnswerState(props.index, activeStep, props.formId, props.companyID).then(() => {
			setActiveStep(activeStep + 1)
			setSend(false)
		})
	}

	return (
		<div className={Styles.container}>
			<h1>LiveTracking</h1>
			<p>Actualiza en tiempo real tu live tracking</p>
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
						<ButtonFA
							name='next'
							onClick={computeAddStep}
							background='dodgerblue'
							color='#fff'
							disabled={send}
						/>
					) : (
						''
					)}
				</div>
			</div>
		</div>
	)
}

export default CustomLiveTracking
