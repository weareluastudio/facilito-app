// REACT
import React, { forwardRef } from 'react'

// MATERIAL
import TextField, { TextFieldProps } from '@material-ui/core/TextField'

const MuiPhoneInput = (props: TextFieldProps, ref: any) => {
	return <TextField {...props} inputRef={ref} fullWidth />
}
export default forwardRef(MuiPhoneInput)
