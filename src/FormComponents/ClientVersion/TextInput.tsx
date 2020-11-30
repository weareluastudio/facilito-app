// REACT
import React, { ChangeEvent, useState } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import TextField from '@material-ui/core/TextField'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPIEDADES DE TEXTO
interface TextComponent extends WriteFormComponent {
	isLong?: boolean
}
const TextInput: React.FC<TextComponent> = (props: TextComponent) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [value, setValue] = useState('')

	// CAMBIAR VALOR
	const changeValue = (ev: ChangeEvent) => {
		const inp = ev.target as HTMLInputElement
		setValue(inp.value)
	}

	return (
		<>
			<TextField
				label={
					props.label || (props.isLong ? lang.newForm.defValues.long : lang.newForm.defValues.short)
				}
				helperText={props.helper || lang.newForm.defValues.helper}
				className={Styles.textField}
				required={props.required}
				onChange={changeValue}
				multiline={props.isLong}
				inputProps={props.isLong ? undefined : { maxLength: 60 }}
			/>
			{!props.isLong && <span className={Styles.textFieldCount}>{`${value.length}/60`}</span>}
		</>
	)
}

export default TextInput
