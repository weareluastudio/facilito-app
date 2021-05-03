// REACT
import React, { useState } from 'react'

// ESTILOS
import Styles from './Footer.module.scss'

// STRINGS
import { useStrings } from 'Hooks/Context'
import { useHistory } from 'react-router'
import { useToggleFooter } from './Hooks/Path'

const Footer = () => {
	// MOSTRAR/OCULTAR
	const [showFooter, setShowFooter] = useState<boolean>(false)

	// STRINGS
	const lang = useStrings()

	// HISTORY
	const history = useHistory()
	const initialPath = history.location.pathname

	// HOOKS
	useToggleFooter(setShowFooter, initialPath, history)

	console.log('re render footer')

	return (
		<footer className={Styles.container} style={{ display: showFooter ? 'flex' : 'none' }}>
			<strong>{lang.footer.title}</strong>
			<div className={Styles.links}>
				<a
					target='_blank'
					rel='noopener noreferrer'
					href='https://appfacilito.com/privacy.pdf'
					title={lang.footer.privacy}>
					{lang.footer.privacy}
				</a>
				<a
					target='_blank'
					rel='noopener noreferrer'
					href='https://appfacilito.com/terms.pdf'
					title={lang.footer.terms}>
					{lang.footer.terms}
				</a>
			</div>
		</footer>
	)
}

export default Footer
