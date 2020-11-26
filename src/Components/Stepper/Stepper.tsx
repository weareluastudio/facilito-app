// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './Stepper.module.scss'

// MATERIAL
import StepLabel from '@material-ui/core/StepLabel/StepLabel'
import Stepper from '@material-ui/core/Stepper/Stepper'
import Button from '@material-ui/core/Button/Button'
import Step from '@material-ui/core/Step/Step'

// ICONOS
import CheckCircle from '@material-ui/icons/CheckCircle'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES
interface StepperProps {
	icons: JSX.Element[]
	className?: string
	static?: boolean
	defStep?: number
	steps: string[]
}

const CustomStepper: React.FC<StepperProps> = (props: StepperProps) => {
	// ESTADO
	const [activeStep, setActiveStep] = useState<number>(props.defStep || 0)

	// STRINGS
	const lang = useStrings()

	// CAMBIAR
	const next = () => setActiveStep(activeStep + 1)
	const back = () => setActiveStep(activeStep - 1)

	return (
		<div className={`${Styles.container} ${props.className}`}>
			<Stepper alternativeLabel activeStep={activeStep}>
				{props.steps.map((label: string, key: number) => (
					<Step className={Styles.step} key={label}>
						<StepLabel
							icon={key === activeStep - 1 ? <CheckCircle /> : props.icons[key]}
							className={key === activeStep ? Styles.activeLabel : Styles.label}>
							{label}
						</StepLabel>
					</Step>
				))}
			</Stepper>
			{!props.static && (
				<div className={Styles.controls}>
					<Button onClick={back}>{lang.components.stepper.back}</Button>
					<Button onClick={next}>{lang.components.stepper.next}</Button>
				</div>
			)}
		</div>
	)
}

export default CustomStepper
