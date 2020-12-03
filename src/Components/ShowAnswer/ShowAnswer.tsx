// REACT
import React from 'react'

// ESTILOS
import Styles from './ShowAnswer.module.scss'

// ICONOS

// INTERFACE PROPS
interface ShowAnswerProps {
	answer: FormAnswerItem
}

const ShowAnswer: React.FC<ShowAnswerProps> = (props: ShowAnswerProps) => {
	

	return (
		<div className={Styles.container}>
            {Object.keys(props.answer).map((key: string, i: number)=>{
                return(
                    <div className={Styles.cont_info} key={i}>
                        <h2>{props.answer[key].quest}</h2>
                        <p>{props.answer[key].answer}</p>
                    </div>
                )
            })}
		</div>
	)
}

export default ShowAnswer
