// REACT
import React, { ChangeEvent, useState, useEffect, MouseEvent } from 'react'

// ASSETS
import Icon from 'Assets/brand/icon-alt.png'

// ICONOS
import Visibility from '@material-ui/icons/Visibility'
import MoreVert from '@material-ui/icons/MoreVert'
import Palette from '@material-ui/icons/Palette'
import Send from '@material-ui/icons/Send'

// MATERIAL
import CircularProgress from '@material-ui/core/CircularProgress'
import IconButton from '@material-ui/core/IconButton'
import Button from '@material-ui/core/Button'

// ESTILOS
import Styles from './FormTopbar.module.scss'

// HOOKS
import { useCompany, useStrings, useUser } from 'Hooks/Context'

// COMPONENTES
import SaveOnCloud from 'Components/SaveOnCloud/SaveOnCloud'

// UTILS
import { publishForm, unPublishForm } from 'Utils/Forms'
import { copyToClipboard, shareLink } from 'Utils/Tools'

// ICONOS
const icons = [<Palette />, <Visibility />, <Send />]

// PROPIEDADES
interface FormTopbarProps {
	onTitle: (title: string) => any
	onSave: (ctrl: boolean) => any
	defValue?: string
	public: boolean
	id: string
}

const FormTopbar: React.FC<FormTopbarProps> = (props: FormTopbarProps) => {
	// STRINGS Y USER
	const lang = useStrings()
	const user = useUser()
	const company = useCompany()

	// ESTADO
	const [published, setPublished] = useState<boolean>(props.public)

	// ENVIAR INPUT
	const sendTitle = (ev: ChangeEvent) => {
		const inp = ev.target as HTMLInputElement
		const val: string = inp.value.trim()
		props.onTitle(val)
	}

	// COPIAR LINK
	const shareForm = (ev: MouseEvent) => {
		// @ts-ignore
		if (navigator.share) {
			window.Alert({
				...lang.newForm.share,
				type: 'window',
				fixed: false,
			})
			shareLink(ev, 'Facilito APP', 'Responde este formulario en Facilito-APP')
		} else
			copyToClipboard(
				ev,
				'Tu link del formulario se a copiado correctamente a tu portapapeles.',
				`${window.location.origin}/f/${company?.url}/${props.id}`
			)
	}

	// PUBLICAR FORMULARIO
	const publishFormEvent = () => {
		// GUARDAR
		props.onSave(false)

		// ANIMACIÓN
		const loadingIcon = (
			<div className={Styles.publishAnimation}>
				<CircularProgress />
				<p>{lang.newForm.publishMsg}</p>
			</div>
		)

		// ALERT
		window.Alert({
			...lang.newForm.publishAlert,
			type: 'window',
			customElements: loadingIcon,
			fixed: true,
		})

		// PUBLICAR
		if (company?.url) {
			if (!published)
				publishForm(company?.url, props.id).then(() =>
					window.Alert({
						title: lang.newForm.publishSuccess.title,
						body: '',
						type: 'confirm',
						confirmText: lang.newForm.publishSuccess.seeBtn,
						onHide: () => setPublished(true),
						onConfirm: () => window.open(`${window.location.origin}/f/${company?.url}/${props.id}`),
						customElements: (
							<p>
								{lang.newForm.publishSuccess.body}
								{': '}
								<br />
								<br />
								<a
									style={{ color: 'var(--lightblue)' }}
									rel='noopener noreferrer'
									href={`${window.location.origin}/f/${company?.url}/${props.id}`}
									target='_blank'>{`${window.location.origin}/f/${company?.url}/${props.id}`}</a>{' '}
								<br />
								<br />
								{lang.newForm.publishSuccess.see}
							</p>
						),
					})
				)
			else {
				window.Alert({
					...lang.newForm.unPublishAlert,
					type: 'confirm',
					onConfirm: () => unPublishForm(company?.url, props.id).then(() => setPublished(false)),
				})
			}
		}
	}

	// ACTUALIZAR ESTADO DE PUBLICACIÓN
	useEffect(() => {
		setPublished(props.public)
	}, [props])

	// PREVIEW
	const openPreview = () => window.open(`${window.location.origin}/f/${company?.url}/${props.id}`)

	// BOTONES DE ACCIÓN
	const actionsList = [undefined, openPreview, shareForm]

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
						<Button key={key} onClick={actionsList[key]}>
							{icons[key]}
							{btn}
						</Button>
					))}
				</div>
				<Button
					className={published ? Styles.unPublish : Styles.publish}
					onClick={publishFormEvent}>
					{published ? lang.newForm.unPublish : lang.newForm.publish}
				</Button>
				<IconButton>
					<MoreVert />
				</IconButton>
				{user?.picture && <img src={user.picture} alt='User Pic' />}
			</div>
		</div>
	)
}

export default FormTopbar
