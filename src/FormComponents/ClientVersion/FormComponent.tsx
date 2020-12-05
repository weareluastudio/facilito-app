// REACT
import React, { ChangeEvent, FocusEvent } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import Checkbox from '@material-ui/core/Checkbox'
import Radio from '@material-ui/core/Radio'

// COMPONENTS
import FormMultipleOptions from './MultipleOption'
import SectionText from './SectionText'
import TextInput from './TextInput'
import FormMedia from './Media'

// INTERFAZ
interface FormWriteComponentProps extends WriteFormComponent {
	onChange?: (ev: ChangeEvent) => any
	onBlur?: (ev: FocusEvent) => any
}

const FormComponent: React.FC<FormWriteComponentProps> = (props: FormWriteComponentProps) => {
	return (
		<div className={Styles.container}>
			<div className={Styles.content}>
				{props.name === 'short' ? (
					<TextInput {...props} />
				) : props.name === 'long' ? (
					<TextInput {...props} isLong />
				) : props.name === 'radios' ? (
					<FormMultipleOptions {...props} InputElement={Radio} isRadio />
				) : props.name === 'checkboxes' ? (
					<FormMultipleOptions {...props} InputElement={Checkbox} />
				) : props.name === 'select' ? (
					<FormMultipleOptions {...props} />
				) : props.name === 'link' ? (
					<SectionText {...props} isAnchor />
				) : props.name === 'title' ? (
					<SectionText {...props} />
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
