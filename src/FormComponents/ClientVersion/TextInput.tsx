// REACT
import React, { ChangeEvent, FocusEvent } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import TextField from '@material-ui/core/TextField'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES DE TEXTO
interface TextComponent extends WriteFormComponent {
	onChange?: (ev: ChangeEvent) => any
	onBlur?: (ev: FocusEvent) => any
	type?: 'number' | 'email' | 'text'
}
const TextInput: React.FC<TextComponent> = (props: TextComponent) => {
	// STRINGS
	const lang = useStrings()

	return (
		<>
			<TextField
				label={
					(props.label ||
						(props.isLong ? lang.newForm.defValues.long : lang.newForm.defValues.short)) +
					(props.required ? '*' : '')
				}
				error={props.error}
				value={props.value}
				helperText={props.helper || lang.newForm.defValues.helper}
				className={Styles.textField}
				onChange={props.onChange}
				onBlur={props.onBlur}
				type={props.type}
				id={props.name + '_' + props.id}
				name={props.name + '_' + props.id}
				multiline={props.isLong}
				inputProps={props.isLong ? undefined : { maxLength: 60 }}
			/>
			{!props.isLong && (
				<span
					style={props.error ? { color: '#f44336' } : undefined}
					className={Styles.textFieldCount}>{`${(props.value.toString() || '').length}/60`}</span>
			)}
		</>
	)
}

export default TextInput
