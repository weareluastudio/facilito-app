// REACT
import React, { useEffect } from 'react'

// HOOKS
import { useStrings } from 'Hooks/Context'

// ESTILOS
import Styles from '../../ProductSidebar.module.scss'

// MATERIAL
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'

// PROPIEDADES
interface PayMethodsProps {
	className?: string
	setFieldValue: (name: string, value: string | null) => unknown
	value: any
}

const PayMethods = ({ className, setFieldValue, value }: PayMethodsProps) => {
	// STRINGS
	const lang = useStrings()

	// ASIGNAR MÉTODO
	const handleMethods = (ev: React.ChangeEvent<{ name?: string | undefined; value: unknown }>) =>
		setFieldValue('payMethod', ev.target.value as string)

	// ENVIAR VALOR POR DEFECTO
	const defPay: string = lang.form.cart.pay[0]
	useEffect(() => {
		setFieldValue('payMethod', defPay)
	}, [setFieldValue, defPay])

	return (
		<FormControl component='fieldset' className={`${Styles.shopPayMethods} ${className}`}>
			<InputLabel id='pay-methods-label-inp'>{lang.form.cart.payTitle}</InputLabel>
			<Select
				onChange={handleMethods}
				labelId='pay-methods-label'
				id='pay-methods'
				defaultValue={lang.form.cart.pay[0] || ''}
				value={(value as string) || lang.form.cart.pay[0]}>
				{lang.form.cart.pay.map((pMethod: string, key: number) => (
					<MenuItem value={pMethod} key={`product_cart_method_${key}`}>
						{pMethod}
					</MenuItem>
				))}
			</Select>
		</FormControl>
	)
}

export default PayMethods
