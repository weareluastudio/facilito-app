// REACT
import React, { RefObject, useContext, useEffect, useRef } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import TextField from '@material-ui/core/TextField'

// HOOKS
import { useStrings } from 'Hooks/Context'
import FormContext from 'Views/Form/Helpers/Context'

// PROPIEDADES DE TEXTO
interface TextComponent {
	type?: React.InputHTMLAttributes<unknown>['type']
	isLong?: boolean
	name?: string
	id?: number
}
const TextInput: React.FC<TextComponent> = (eProps: TextComponent) => {
	// STRINGS
	const lang = useStrings()

	// REFERENCIA
	const field: RefObject<HTMLDivElement> = useRef(null)

	// FORM PROPS
	const props = useContext(FormContext)

	useEffect(() => {
		// LABEL
		const label = field.current?.children[0] as HTMLLabelElement
		const height = (label?.clientHeight || 0) / 16 - 1

		// AJUSTAR LABEL
		label.style.top = `-${height * 20}px`
	}, [])

	return (
		<TextField
			ref={field}
			label={
				(props.label ||
					(eProps.isLong ? lang.newForm.defValues.long : lang.newForm.defValues.short)) +
				(props.required ? '*' : '')
			}
			error={props.error}
			value={props.value}
			helperText={props.helper || undefined}
			className={Styles.textField}
			onChange={props.onChange}
			onBlur={props.onBlur}
			type={eProps.type}
			id={`${eProps.name || props.name}_${eProps.id || props.id}`}
			name={`${eProps.name || props.name}_${eProps.id || props.id}`}
			multiline={eProps.isLong}
			inputProps={eProps.isLong ? undefined : { maxLength: 60 }}
		/>
	)
}

export default TextInput
