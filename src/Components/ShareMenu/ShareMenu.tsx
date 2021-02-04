// REACT
import React, { MouseEvent } from 'react'

// ESTILOS
import Styles from './ShareMenu.module.scss'

// MATERIAL
import MenuItem from '@material-ui/core/MenuItem'
import Menu from '@material-ui/core/Menu'
import Fade from '@material-ui/core/Fade'

// ICONOS
import GetApp from '@material-ui/icons/GetApp'
import Share from '@material-ui/icons/Share'
import Code from '@material-ui/icons/Code'

// HOOKS
import { useStrings, useCompany } from 'Hooks/Context'

// TOOLS
import { copyToClipboard, downloadQR, shareLink } from 'Utils/Tools'
import FormFrame from 'Components/FormFrame/FormFrame'

interface ShareMenuProps {
	shareOptions: HTMLElement | null
	onClose: EmptyFunction
	formQR: string
	open: boolean
	url?: string
	id: string
}

const ShareMenu = (props: ShareMenuProps) => {
	// STRINGS
	const lang = useStrings()
	const company = useCompany()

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
				lang.newForm.shareSuccess.title,
				'',
				<div>
					<p>
						{lang.newForm.shareSuccess.body}
						<br />
						<a
							style={{ display: 'block', marginTop: '10px', color: 'var(--lightblue)' }}
							target='_blank'
							rel='noopener noreferrer'
							href={`https://appfacilito.com/f/${company?.url}/${props.url}`}
							title='FormURL'>{`https://appfacilito.com/f/${company?.url}/${props.url}`}</a>
						<br />
					</p>
					<p>
						{lang.newForm.shareSuccess.bit}
						<br />
						<a
							style={{ display: 'block', marginTop: '10px', color: 'var(--lightblue)' }}
							target='_blank'
							rel='noopener noreferrer'
							href={`https://${bitly}`}
							title='Bitly'>
							{bitly}
						</a>
					</p>
				</div>,
				`${window.location.origin}/f/${company?.url}/${props.url}`
			)

		// CERRAR
		props.onClose()
	}

	// CREAR IFRAME
	const copyIFrame = (ev: MouseEvent) => {
		// GUARDAR SIZE
		const url: string = `${window.location.origin}/f/${company?.url}/${props.url}`
		let iFrameSize: string = "width='300' height='400'"
		const saveSize = (w: string, h: string) => (iFrameSize = `width='${w}' height='${h}'`)

		// COMPONENTE
		window.Alert({
			title: lang.newForm.iFrame.title,
			body: '',
			type: 'confirm',
			confirmText: lang.newForm.iFrame.copy,
			onHide: props.onClose,
			onConfirm: () => {
				// CREAR Y COPIAR IFRAME
				const iframeCode: string = `<iframe src='${url}' ${iFrameSize} title='${props.url}'/>`
				copyToClipboard(
					ev,
					lang.newForm.shareFrame.title,
					lang.newForm.shareFrame.body,
					undefined,
					iframeCode
				)
			},
			customElements: <FormFrame url={url} onSize={saveSize} />,
		})
	}

	// CERRAR
	const handlePublishOptionsClose = () => props.onClose()

	// DESCARGAR QR
	const downloadQREmb = () => downloadQR(props.formQR, props.id)

	// BITLY
	const bitly: string = `bit.ly/${company?.url}_${props.url}`

	return (
		<Menu
			keepMounted
			id='share-menu'
			anchorEl={props.shareOptions}
			open={props.open}
			TransitionComponent={Fade}
			className={Styles.shareMenu}
			onClose={handlePublishOptionsClose}>
			<MenuItem className={Styles.shareItem} onClick={shareForm}>
				<Share />
				{lang.newForm.shareMenu.link}
			</MenuItem>
			<MenuItem className={Styles.shareItem} onClick={copyIFrame}>
				<Code />
				{lang.newForm.shareMenu.insert}
			</MenuItem>
			<MenuItem className={Styles.qrItem} onClick={downloadQREmb}>
				<div>
					<GetApp />
					{lang.newForm.shareMenu.qr}
				</div>
				<img src={props.formQR} alt='Form QR' />
			</MenuItem>
		</Menu>
	)
}

export default ShareMenu
