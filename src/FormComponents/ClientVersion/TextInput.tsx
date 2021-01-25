// REACT
import React, { ChangeEvent, FocusEvent, RefObject, useEffect, useRef } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import TextField from '@material-ui/core/TextField'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES DE TEXTO
interface TextComponent extends WriteFormComponent {
	onChange?: (ev: ChangeEvent) => unknown
	onBlur?: (ev: FocusEvent) => unknown
	type?: 'number' | 'email' | 'text'
}
const TextInput: React.FC<TextComponent> = (props: TextComponent) => {
	// STRINGS
	const lang = useStrings()

	// REFERENCIA
	const field: RefObject<HTMLDivElement> = useRef(null)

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
					(props.isLong ? lang.newForm.defValues.long : lang.newForm.defValues.short)) +
				(props.required ? '*' : '')
			}
			error={props.error}
			value={props.value}
			helperText={props.helper || undefined}
			className={Styles.textField}
			onChange={props.onChange}
			onBlur={props.onBlur}
			type={props.type}
			id={props.name + '_' + props.id}
			name={props.name + '_' + props.id}
			multiline={props.isLong}
			inputProps={props.isLong ? undefined : { maxLength: 60 }}
		/>
	)
}

export default TextInput
