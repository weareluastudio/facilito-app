// REACT
import React from 'react'
import { orderAnswers } from 'Utils/Tools'

// ESTILOS
import Styles from './ShowAnswer.module.scss'

// INTERFACE PROPS
interface ShowAnswerProps {
	answer: { [id: string]: FormAnswerItem }
	components: FormComponent[]
}

const ShowAnswer: React.FC<ShowAnswerProps> = (props: ShowAnswerProps) => {
	const orderedKeys: FormAnswerItem[] = orderAnswers(props.components, props.answer)

	return (
		<div className={Styles.container}>
			{orderedKeys.map((item: FormAnswerItem, i: number) => {
				return (
					<div className={Styles.cont_info} key={i}>
						<h3>{item.quest}</h3>
						<p>{item.answer}</p>
					</div>
				)
			})}
		</div>
	)
}

export default ShowAnswer
