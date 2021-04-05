// REACT
import React, { memo, useContext } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'

// COMPONENTES
import { getComponent } from 'Views/Form/Components/ComponentSwitcher'

interface FormComponentProps {
	productsList: Product[]
	allowProductDropdown: boolean
}
const FormComponent: React.FC<FormComponentProps> = (props: FormComponentProps) => {
	// CONTEXTO
	const { name, switch_1 } = useContext(FormContext)

	if (name === 'coupons' && !switch_1) return <></>
	else
		return (
			<div className={Styles.container}>
				<div className={Styles.content}>
					{getComponent(name, props.productsList, props.allowProductDropdown)}
				</div>
			</div>
		)
}

export default memo(FormComponent)
