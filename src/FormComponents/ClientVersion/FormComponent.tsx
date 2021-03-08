// REACT
import React, { memo, useContext } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'
import { useBadge } from 'Hooks/Context'

// COMPONENTES
import { getComponent } from 'Views/Form/Components/ComponentSwitcher'

interface FormComponentProps {
	productsList: Product[]
}
const FormComponent: React.FC<FormComponentProps> = (props: FormComponentProps) => {
	// BADGE
	const badge = useBadge()

	// CONTEXTO
	const { name, switch_1 } = useContext(FormContext)

	if (name === 'coupons' && !switch_1) return <></>
	else
		return (
			<div className={Styles.container}>
				<div className={Styles.content}>{getComponent(name, badge, props.productsList)}</div>
			</div>
		)
}

export default memo(FormComponent)
