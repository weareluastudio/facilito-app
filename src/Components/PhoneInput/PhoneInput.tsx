// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './PhoneInput.module.scss'
import 'react-phone-number-input/style.css'

// REACT INPUT
import PhoneInput from 'react-phone-number-input'
import CustomPhoneNumber from './MuiPhoneInput'
import { StandardTextFieldProps } from '@material-ui/core'
import { getCountryCode } from 'Utils/Location'

// @ts-ignore
interface FlagPhoneInputProps extends Partial<StandardTextFieldProps> {
	value: string
	placeholder?: string
	variant?: 'outlined' | ' filled' | 'standard'
	onChange: (phone: string) => unknown
}

const FlagPhoneInput = (props: FlagPhoneInputProps) => {
	// ESTADO
	const [country, setCountry] = useState<string>('US')

	// PROPIEDADES DEL TEXTFIELD
	const tmpProps = { ...props }

	// @ts-ignore
	delete tmpProps['onChange']
	// @ts-ignore
	delete tmpProps['value']

	// OBTENER CÓDIGO DE PAÍS
	useEffect(() => {
		getCountryCode().then(setCountry)
	}, [])

	return (
		<PhoneInput
			placeholder={props.placeholder}
			value={props.value}
			name={props.name}
			defaultCountry={country}
			onChange={props.onChange}
			className={`${Styles.container} ${
				props.variant === 'outlined'
					? Styles.outlined
					: props.variant === 'standard'
					? Styles.standard
					: Styles.standard
			}`}
			// @ts-ignore
			inputComponent={CustomPhoneNumber}
			numberInputProps={tmpProps}
		/>
	)
}

export default FlagPhoneInput
