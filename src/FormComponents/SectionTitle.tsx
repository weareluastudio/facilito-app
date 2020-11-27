// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// MATERIAL
import Input from '@material-ui/core/Input'

const SectionTitle: React.FC<BlockComponent> = (props: BlockComponent) => {
	return (
		<>
			<Input
				placeholder={props.label}
				className={Styles.label}
				id={`title_${props.id}`}
				inputProps={{ 'aria-label': 'Answer' }}
			/>
			<input
				aria-label='Helper'
				className={`${Styles.label} ${Styles.helper}`}
				placeholder={props.helper}
				id={`title_helper_${props.id}`}
			/>
		</>
	)
}

export default SectionTitle
