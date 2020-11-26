// REACT
import React from 'react'

// ASSETS
import Icon from 'Assets/brand/icon-alt.png'

// ICONOS
import CloudOutlined from '@material-ui/icons/CloudOutlined'
import Visibility from '@material-ui/icons/Visibility'
import MoreVert from '@material-ui/icons/MoreVert'
import Palette from '@material-ui/icons/Palette'
import Send from '@material-ui/icons/Send'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import Button from '@material-ui/core/Button'

// ESTILOS
import Styles from './FormTopbar.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// ICONOS
const icons = [<Palette />, <Visibility />, <Send />]

const FormTopbar = () => {
	// STRINGS
	const lang = useStrings()

	return (
		<div className={Styles.container}>
			<div className={Styles.title}>
				<img src={Icon} alt='Logo' />
				<input type='text' id='title' placeholder={lang.newForm.title} autoComplete='off' />
				<div className={Styles.save}>
					<CloudOutlined />
					<p>{lang.newForm.cloud}</p>
				</div>
			</div>
			<div className={Styles.actions}>
				<div className={Styles.tools}>
					{lang.newForm.topbarBtns.map((btn: string, key: number) => (
						<Button key={key}>
							{icons[key]}
							{btn}
						</Button>
					))}
				</div>
				<Button className={Styles.publish}>{lang.newForm.publish}</Button>
				<IconButton>
					<MoreVert />
				</IconButton>
			</div>
		</div>
	)
}

export default FormTopbar
