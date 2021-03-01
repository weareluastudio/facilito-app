// REACT
import React, { useState, useEffect } from 'react'

// ESTILOS
import Styles from './SaveOnCloud.module.scss'

// ICONOS
import { CloudOutlined } from '@material-ui/icons'

// STRINGS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import CircularProgress from '@material-ui/core/CircularProgress'

// HOOKS
import { useTheme } from '@material-ui/core/styles'

// PROPIEDADES
interface SaveProps {
	onSave: (ctrl: boolean) => unknown
}

const SaveOnCloud = (props: SaveProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [loading, setLoading] = useState<boolean>(false)

	// TEMA
	const theme = useTheme()

	// EVENTOS
	useEffect(() => {
		// INTERVALO
		const interval = setTimeout(() => {
			if (!loading) {
				props.onSave(false)
				setLoading(true)
			}
		}, 60_000)

		const ctrl = (ev: KeyboardEvent) => {
			// CONTROL KEY
			if (ev.ctrlKey || ev.metaKey)
				if (ev.key === 's') {
					ev.preventDefault()
					if (!loading) {
						props.onSave(true)
						setLoading(true)
					}
				}
		}

		// AGREGAR
		window.addEventListener('keydown', ctrl)

		// LIMPIAR
		return () => {
			window.removeEventListener('keydown', ctrl)
			clearTimeout(interval)
		}
	}, [props, loading])

	// REGRESAR A ESTADO INICIAL
	const reset = () => setLoading(false)

	if (loading)
		return (
			<>
				<div className={Styles.loading}>
					<CircularProgress color='primary' className={Styles.progress} size='25px' />
					<p style={{ color: theme.palette.primary.main }}>{lang.newForm.cloudLoad}</p>
				</div>
				<div className={Styles.save} onAnimationEnd={reset}>
					<CloudOutlined color='primary' />
					<p style={{ color: theme.palette.primary.main }}>{lang.newForm.cloud}</p>
				</div>
			</>
		)
	else return <></>
}

export default SaveOnCloud
