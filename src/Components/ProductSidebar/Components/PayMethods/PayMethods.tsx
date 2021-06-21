// REACT
import React, { useEffect, useState } from 'react'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'

// PROPIEDADES
interface PayMethodsProps {
	className?: string
	companyPermissions?: BusinessPermissions
	setFieldValue: (name: string, value: string | null) => unknown
	value: any
}

const PayMethods = ({ className, setFieldValue, value, companyPermissions }: PayMethodsProps) => {
	// STRINGS
	const lang = useStrings()

	// LISTA DE PAGOS
	const [paymentsOptions, setPaymentsOptions] = useState<string[]>([])

	// ASIGNAR MÉTODO
	const handleMethods = (ev: React.ChangeEvent<{ name?: string | undefined; value: unknown }>) =>
		setFieldValue('payMethod', ev.target.value as string)

	// ENVIAR VALOR POR DEFECTO
	const defPay: string = lang.form.cart.pay[0]
	useEffect(() => {
		if (!value || value?.length === 0) setFieldValue('payMethod', defPay)
	}, [setFieldValue, defPay, value])

	// PERMISOS
	const paymentPermission = companyPermissions ? companyPermissions.payments : true
	useEffect(() => {
		if (!paymentPermission)
			setPaymentsOptions(
				lang.form.cart.pay.filter((_payMethod: string, index: number) => index !== 1)
			)
		else setPaymentsOptions(lang.form.cart.pay)
	}, [paymentPermission, lang.form.cart.pay])

	return (
		<FormControl component='fieldset' className={className}>
			<InputLabel id='pay-methods-label-inp'>{lang.form.cart.payTitle}</InputLabel>
			<Select
				onChange={handleMethods}
				labelId='pay-methods-label'
				id='pay-methods'
				defaultValue={paymentsOptions[0] || ''}
				value={(value as string) || paymentsOptions[0]}>
				{paymentsOptions.map((pMethod: string, key: number) => (
					<MenuItem value={pMethod} key={`product_cart_method_${key}`}>
						{pMethod}
					</MenuItem>
				))}
			</Select>
		</FormControl>
	)
}

export default PayMethods
