// REACT
import React, { useState } from 'react'

// HOOKS
import { useHistory } from 'react-router-dom'

// COMPONENTES
import CustomAppBar from './AppBar'

// HOOKS
import { useToggleBar } from './Helper/Hooks'
import { evaluatePath } from './Helper/Tools'

const AppBarContainer = () => {
	// HISTORIAL
	const history = useHistory()

	// TOPBAR
	const [showTopbar, setShowTopbar] = useState<[boolean, boolean]>(
		evaluatePath(history.location.pathname)
	)

	// OCULTAR O MOSTRAR
	useToggleBar(setShowTopbar, history)

	if (showTopbar[0]) return <CustomAppBar showSearchBar={showTopbar[1]} />
	else return null
}

export default AppBarContainer
