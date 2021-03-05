import React, { useState, useEffect } from 'react'

// ESTILOS
import Styles from './SelectTopic.module.scss'

// COMPONENTES
import Color from 'Components/Color/Color'
import StockImages from 'Components/StockImages/StockImages'

// HOOKS
import { useStrings } from 'Hooks/Context'

export interface SelectTopicProps {
	onBackground: any
	onBackgroundImage: any
	colorInitial: string
	state: string
	setState: any
	onChange?: any
	callback?: any
}

const SelectTopic: React.FC<SelectTopicProps> = (props: SelectTopicProps) => {
	const [state, setState] = useState<string>(props.state)

	// LENGUAJE
	const lang = useStrings()

	const updateState = (e: string) => () => {
		setState(e)
		props.setState(e)
	}

	useEffect(() => {
		setState(props.state)
	}, [props.state])

	return (
		<div className={Styles.container}>
			<section className={Styles.header}>
				<div
					onClick={updateState('color')}
					style={{ background: state === 'color' ? '#F2F2F2' : '#fff' }}>
					<p style={{ fontWeight: state === 'color' ? 'bold' : 'normal' }}>Color</p>
				</div>
				<div
					onClick={updateState('picture')}
					style={{ background: state === 'picture' ? '#F2F2F2' : '#fff' }}>
					<p style={{ fontWeight: state === 'picture' ? 'bold' : 'normal' }}>Picture</p>
				</div>
			</section>
			<section className={Styles.cont_state}>
				{state === 'color' ? (
					<>
						<h1 style={{ marginTop: '20px' }}>{lang.form_edit.edit_color}</h1>
						<p style={{ marginBottom: '20px' }}>{lang.form_edit.set_color}</p>
						<Color
							onBackground={props.onBackground}
							colorInitial={props.colorInitial}
							onChange={props.onChange}
						/>
					</>
				) : state === 'picture' ? (
					<>
						<h1 style={{ marginTop: '20px' }}>Selecione una fotografia</h1>
						<p style={{ marginBottom: '20px' }}>Puedes añadir o cambiar la fotografia de tema</p>
						<StockImages callback={props.callback} onBackgroundImage={props.onBackgroundImage} />
					</>
				) : (
					''
				)}
			</section>
		</div>
	)
}

export default SelectTopic
