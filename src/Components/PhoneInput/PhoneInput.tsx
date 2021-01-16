// REACT
import React from 'react'

// PHONE
// @ts-ignore
import ReactPhoneInput from 'react-phone-input-material-ui'

// MATERIAL
import { TextField, Theme, withStyles } from '@material-ui/core'
import { Styles } from '@material-ui/core/styles/withStyles'
import { StandardTextFieldProps } from '@material-ui/core/TextField/TextField'

// ESTILOS
const styles: Styles<Theme, {}, string> = (theme) => ({
	field: {
		margin: '10px 0',
	},
	countryList: {
		...theme.typography.body1,
	},
})

interface PhoneFieldProps extends StandardTextFieldProps {
	defaultCountry?: string
}
const PhoneField = (props: PhoneFieldProps) => {
	return (
		<ReactPhoneInput
			value={props.value}
			defaultCountry={props.defaultCountry || 'gt'}
			onChange={props.onChange}
			component={TextField}
		/>
	)
}

export default withStyles(styles)(PhoneField)
