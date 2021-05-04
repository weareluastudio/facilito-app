// REACT
import React from 'react'
import { orderAnswers } from 'Utils/Tools'

// ESTILOS
import Styles from './ShowAnswer.module.scss'

// INTERFACE PROPS
interface ShowAnswerProps {
	answer: FormAnswerItemContainer
	components: FormComponent[]
}

const ShowAnswer: React.FC<ShowAnswerProps> = (props: ShowAnswerProps) => {
	const orderedKeys: OrderedAnswer[] = orderAnswers(props.components, props.answer)

	return (
		<div className={Styles.container}>
			{orderedKeys.map((item: OrderedAnswer, i: number) => {
				return (
					<div className={Styles.cont_info} key={i}>
						<h3>{item.answer.quest}</h3>
						<p>{item.answer.answer}</p>
					</div>
				)
			})}
		</div>
	)
}

export default ShowAnswer
