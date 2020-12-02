// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponents.module.scss'

const Item: React.FC<FormComponentItemProps> = (props: FormComponentItemProps) => {
	return (
		<div className={Styles.item} ref={props.ref}>
			{props.icon}
			<p>{props.text}</p>
		</div>
	)
}

export default Item
