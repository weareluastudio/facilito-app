// REACT
import React, { useState, MouseEvent } from 'react'

// ESTILOS
import Styles from './CardTemplate.module.scss'

// ICONOS
import { Queue } from '@material-ui/icons'
import { MoreVert } from '@material-ui/icons'
import AddTemplate from 'Components/AddTemplate/AddTemplate'

interface CardTemplateProps {
	image: string
	title: string
	action?: boolean
	className?: any
	style?: any
}

const CardTemplate = (props: CardTemplateProps) => {
	// ESTADO
	const [closeMenu, setCloseMenu] = useState<any>(null)
	const openCloseMenu = Boolean(closeMenu)

	// CERRAR
	const closeCloseMenu = () => setCloseMenu(null)

	// ABRIR MENU
	const openCloseMenuEv = (ev: MouseEvent<HTMLOrSVGElement>) => setCloseMenu(ev.currentTarget)

	return (
		<div
			className={`${Styles.container} ${props.className ? props.className : ''}`}
			style={props.style}>
			<img src={props.image} alt={props.title} />
			<div className={Styles.information}>
				<div className={Styles.cont_info}>
					<h3>{props.title}</h3>
					<div className={Styles.descript}>
						<Queue style={{ color: '#7F43D9', marginRight: '5px' }} />
						<p>Opened 20:16 pm</p>
					</div>
				</div>
				<MoreVert style={{ color: 'gray' }} onClick={openCloseMenuEv} />
				<AddTemplate
					onClose={closeCloseMenu}
					open={openCloseMenu}
					anchorEl={closeMenu}
					templateID={props.title}
				/>
			</div>
		</div>
	)
}

export default CardTemplate
