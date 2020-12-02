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
import { useStrings } from 'Hooks/Context'

// TOOLS
import { copyToClipboard, downloadQR, shareLink } from 'Utils/Tools'

interface ShareMenuProps {
	shareOptions: HTMLElement | null
	onClose: () => any
	formQR: string
	open: boolean
	url?: string
	id: string
}

const ShareMenu = (props: ShareMenuProps) => {
	// STRINGS
	const lang = useStrings()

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
				`${window.location.origin}/f/${props.url}/${props.id}`
			)

		// CERRAR
		props.onClose()
	}

	// CERRAR
	const handlePublishOptionsClose = () => props.onClose()

	// DESCARGAR QR
	const downloadQREmb = () => downloadQR(props.formQR, props.id)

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
			<MenuItem className={Styles.shareItem} onClick={shareForm}>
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
