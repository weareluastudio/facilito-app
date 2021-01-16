// REACT
import React from 'react'

// PHONE
// @ts-ignore
import MuiPhoneNumber from 'material-ui-phone-number'

// MATERIAL
import { Theme, withStyles } from '@material-ui/core'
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
const PhoneField = (_props: PhoneFieldProps) => {
	return <MuiPhoneNumber regions='america' />
}

export default withStyles(styles)(PhoneField)
