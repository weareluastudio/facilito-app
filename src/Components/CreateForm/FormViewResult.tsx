// REACT
import React from 'react'

// ESTILOS
import Styles from './CreateForm.module.scss'

// LENGUAJE
import { useStrings } from 'Hooks/Context'

// ICONOS
import { Chat, CloudOutlined, MailOutline, MoreVert } from '@material-ui/icons'

// PROPS
interface FormViewResultProps {
	title: string
	state: string
	respuestas: number
}

// COMPONENTE
const FormViewResults: React.FC<FormViewResultProps> = (props: FormViewResultProps) => {
	// LENGUAJE
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			<div className={Styles.container_view}>
				<h1>{props.title}</h1>
				<div className={Styles.state_form}>
					<p>{props.state}</p>
				</div>
				<div className={Styles.redes}>
					<div>
						<CloudOutlined />
					</div>
					<div>
						<Chat />
					</div>
					<div style={{ background: '#0000001A' }}>
						<MailOutline />
					</div>
				</div>
				<div className={Styles.answers}>
					<div className={Styles.ans}>
						{props.respuestas} {lang.forms.answers}
					</div>
					<MoreVert />
				</div>
			</div>
		</div>
	)
}

export default FormViewResults
