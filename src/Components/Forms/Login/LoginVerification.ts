// REACT
import { FormEvent, MouseEvent, MutableRefObject, RefObject } from 'react'

// TOOLS
import { signingUser } from 'Utils/Auth'

export const startSigning = async (
	ev: FormEvent | MouseEvent,
	userData: MutableRefObject<LoginData | SigningData>,
	progressRef: RefObject<HTMLDivElement>,
	isNew?: boolean
) => {
	// BOTÓN
	const btn = ev.target as HTMLElement

	// EVITAR RELOAD
	ev.preventDefault()

	// ALERTA DE ERROR
	const onError = (error: firebase.default.auth.AuthError | string) => {
		window.Alert({
			type: 'error',
			title: 'Ocurrió un error',
			onHide: () => {
				if (progressRef.current) progressRef.current.style.display = 'none'
				btn.style.pointerEvents = 'initial'
			},
			body: typeof error === 'string' ? error : error.message,
		})
	}

	// VALIDAR USUARIO
	if (progressRef.current) progressRef.current.style.display = 'block'
	signingUser(
		isNew ? userData.current.semail : userData.current.email,
		isNew ? userData.current.spass : userData.current.pass,
		isNew ? userData.current.name : undefined,
		onError
	)

	return null
}
