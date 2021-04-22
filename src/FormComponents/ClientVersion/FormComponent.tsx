// REACT
import React, { memo, useContext } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'

// COMPONENTES
import { getComponent } from 'Views/Form/Components/ComponentSwitcher'

const FormComponent: React.FC = () => {
	// CONTEXTO
	const { name, switch_1 } = useContext(FormContext)

	if (name === 'coupons' && !switch_1) return <></>
	else
		return (
			<div className={Styles.container}>
				<div className={Styles.content}>{getComponent(name)}</div>
			</div>
		)
}

export default memo(FormComponent)
