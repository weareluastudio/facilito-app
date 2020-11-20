// REACT
import React from 'react'

// ESTILOS
import Styles from './Summary.module.scss'

// LENGUAJE
import { useStrings } from 'Hooks/Context'

// ICONOS

// INTERFACE PROPS
interface SummaryProps {
	period: any[]
	qualification: number[]
}

const Summary: React.FC<SummaryProps> = (props: SummaryProps) => {
	// LENGUAJE
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			<h1>{lang.summary.title}</h1>
			<p>
				{lang.summary.desc}: {props.period[0]} - {props.period[1]}
			</p>
			<div className={Styles.mark}>
				<div
					className={Styles.por_mark}
					style={{ width: (props.qualification[0] / props.qualification[1]) * 100 + '%' }}
				/>
			</div>
			<h1>#: {props.qualification[0]}</h1>
		</div>
	)
}

export default Summary
