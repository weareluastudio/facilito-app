// REACT
import React from 'react'

// ESTILOS
import Styles from './CreateForm.module.scss'

// LENGUAJE
import { useStrings } from 'Hooks/Context'

// ICONOS
import { CloudOutlined, MailOutline, MoreVert } from '@material-ui/icons'
import whats from 'Assets/icons/whatsapp.svg'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// PROPS
interface FormViewResultProps {
	id: string
	title: string
	state: boolean
	respuestas: number
	metodos?: ('whatsapp' | 'email')[]
}

// COMPONENTE
const FormViewResults: React.FC<FormViewResultProps> = (props: FormViewResultProps) => {
	// LENGUAJE
	const lang = useStrings()

	// HISTORY
	const history = useHistory()

	// REDIRECCIONAR A ANSWERS
	const redirectRuter = () => {
		const tmpRuta: string = ROUTES.answers.replace(':formID', props.id)
		history.push(tmpRuta)
	}

	const openForm = () => {
		const tmpRoute: string = ROUTES.newForm.replace(':formID', props.id)
		history.push(tmpRoute)
	}

	return (
		<div className={Styles.container}>
			<div className={Styles.container_view}>
				<h1 onClick={openForm}>{props.title}</h1>
				<div className={Styles.state_form} onClick={openForm} style={{color: props.state?'#1aa5bb':'red', backgroundColor: props.state?'#1aa5bb1a':'rgba(255, 0, 0, 0.356)'}}>
					<p>{props.state ? 'PUBLICADO' : 'OCULTO'}</p>
				</div>
				<div className={Styles.redes} onClick={openForm}>
					<div>
						<CloudOutlined />
					</div>
					<div
						style={{
							background: props.metodos
								? props.metodos.includes('whatsapp')
									? '#1aa5bb'
									: '#0000001A'
								: '#0000001A',
						}}>
						<img src={whats} alt='Whatsapp' />
					</div>
					<div
						style={{
							background: props.metodos
								? props.metodos.includes('email')
									? '#1aa5bb'
									: '#0000001A'
								: '#0000001A',
						}}>
						<MailOutline />
					</div>
				</div>
				<div className={Styles.answers}>
					<div className={Styles.ans} onClick={redirectRuter}>
						{props.respuestas} {lang.forms.answers}
					</div>
					<MoreVert />
				</div>
			</div>
		</div>
	)
}

export default FormViewResults
