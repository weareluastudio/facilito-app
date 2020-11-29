// REACT
import React, { ChangeEvent } from 'react'

// ASSETS
import Icon from 'Assets/brand/icon-alt.png'

// ICONOS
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
import { useStrings, useUser } from 'Hooks/Context'

// COMPONENTES
import SaveOnCloud from 'Components/SaveOnCloud/SaveOnCloud'

// ICONOS
const icons = [<Palette />, <Visibility />, <Send />]

// PROPIEDADES
interface FormTopbarProps {
	onTitle: (title: string) => any
	onSave: () => any
	defValue?: string
}

const FormTopbar: React.FC<FormTopbarProps> = (props: FormTopbarProps) => {
	// STRINGS Y USER
	const lang = useStrings()
	const user = useUser()

	// ENVIAR INPUT
	const sendTitle = (ev: ChangeEvent) => {
		const inp = ev.target as HTMLInputElement
		const val: string = inp.value.trim()
		props.onTitle(val)
	}

	return (
		<div className={Styles.container}>
			<div className={Styles.title}>
				<img src={Icon} alt='Logo' />
				<input
					defaultValue={props.defValue}
					onChange={sendTitle}
					type='text'
					id='title'
					placeholder={lang.newForm.title}
					autoComplete='off'
				/>
				<SaveOnCloud onSave={props.onSave} />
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
				{user?.picture && <img src={user.picture} alt='User Pic' />}
			</div>
		</div>
	)
}

export default FormTopbar
