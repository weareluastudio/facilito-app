// REACT
import React, { ChangeEvent, useState } from 'react'

// ESTILOS
import Styles from './FormComponent.module.scss'

// STRINGS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormHelperText from '@material-ui/core/FormHelperText'
import FormControl from '@material-ui/core/FormControl'
import FormLabel from '@material-ui/core/FormLabel'
import FormGroup from '@material-ui/core/FormGroup'
import Checkbox from '@material-ui/core/Checkbox'

// ENV
import { initialFormData } from 'Env/FormInitials'

const MultipleInput: React.FC<FormInputProps> = (props: FormInputProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [personalOptions, setPersonalOptions] = useState<FormPersonalData>(
		props.personalOptions || initialFormData.includePersonalData
	)

	// OBTENER VALORES
	const onChangeOption = (key: keyof FormPersonalData) => (ev: ChangeEvent<HTMLInputElement>) => {
		// ASIGNAR
		const checked: boolean = ev.target.checked
		const options: FormPersonalData = { ...personalOptions }
		options[key] = checked

		// ENVIAR
		props.onChangePersonalOptions && props.onChangePersonalOptions(options)
		setPersonalOptions(options)
	}

	// LISTA DE OPCIONES
	const optionsList = [personalOptions.phone, personalOptions.address, personalOptions.instructions]
	const optionsKeys: (keyof FormPersonalData)[] = ['phone', 'address', 'instructions']

	return (
		<>
			<FormControl component='fieldset' className={Styles.multipleInputs}>
				<FormLabel component='legend'>{lang.newForm.personalOptions.title}</FormLabel>
				<FormGroup>
					<FormControlLabel
						control={<Checkbox checked color='primary' name='name' disabled />}
						label={lang.newForm.personalOptions.name}
					/>
					<FormControlLabel
						control={<Checkbox checked color='primary' name='email' disabled />}
						label={lang.newForm.personalOptions.email}
					/>
					{lang.newForm.personalOptions.fields.map((field: string, key: number) => (
						<FormControlLabel
							key={`multiple_personal_${key}`}
							control={
								<Checkbox
									color='primary'
									checked={optionsList[key]}
									name={field}
									onChange={onChangeOption(optionsKeys[key])}
								/>
							}
							label={field}
						/>
					))}
				</FormGroup>
				<FormHelperText>{lang.newForm.personalOptions.helper}</FormHelperText>
			</FormControl>
		</>
	)
}

export default MultipleInput
