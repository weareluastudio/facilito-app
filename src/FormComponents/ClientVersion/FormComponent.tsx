// REACT
import React from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import Checkbox from '@material-ui/core/Checkbox'
import Radio from '@material-ui/core/Radio'

// COMPONENTS
import FormMultipleOptions from './MultipleOption'
import SectionTitle from './SectionTitle'
import TextInput from './TextInput'
import FormMedia from './Media'

const FormComponent: React.FC<WriteFormComponent> = (props: WriteFormComponent) => {
	return (
		<div className={Styles.container}>
			<div className={Styles.content}>
				{props.name === 'short' ? (
					<TextInput {...props} />
				) : props.name === 'long' ? (
					<TextInput {...props} isLong />
				) : props.name === 'radios' ? (
					<FormMultipleOptions {...props} InputElement={Radio} />
				) : props.name === 'checkbox' ? (
					<FormMultipleOptions {...props} InputElement={Checkbox} />
				) : props.name === 'select' ? (
					<FormMultipleOptions {...props} />
				) : props.name === 'title' ? (
					<SectionTitle {...props} />
				) : props.name === 'image' ? (
					<FormMedia {...props} />
				) : props.name === 'video' ? (
					<FormMedia {...props} isVideo />
				) : (
					<TextInput {...props} />
				)}
			</div>
		</div>
	)
}

export default FormComponent
