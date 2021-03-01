// REACT
import React from 'react'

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
}

const PayMethods = ({ className }: PayMethodsProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<FormControl component='fieldset' className={`${Styles.shopPayMethods} ${className}`}>
			<InputLabel id='pay-methods-label-inp'>{lang.form.cart.payTitle}</InputLabel>
			<Select labelId='pay-methods-label' id='pay-methods' value={lang.form.cart.pay[0]}>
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
