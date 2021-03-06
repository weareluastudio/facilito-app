// REACT
import React, { useEffect } from 'react'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// ESTILOS
import Styles from './ShippingMethods.module.scss'

// MATERIAL
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'

// PROPIEDADES
interface PayMethodsProps {
	className?: string
	shippingPrices?: ShippingPrice[]
	setFieldValue: (name: string, value: string | null) => unknown
	value: any
}

const ShippingMethods = ({ className, setFieldValue, value, shippingPrices }: PayMethodsProps) => {
	// STRINGS
	const lang = useStrings()
	const badge = useBadge()

	// ASIGNAR MÉTODO
	const handleMethods = (ev: React.ChangeEvent<{ name?: string | undefined; value: unknown }>) =>
		setFieldValue('shippingMethod', ev.target.value as string)

	// ENVIAR VALOR POR DEFECTO
	useEffect(() => {
		if (shippingPrices)
			setFieldValue(
				'shippingMethod',
				`${shippingPrices[0].name} - ${badge} ${shippingPrices[0].price}`
			)
	}, [setFieldValue, shippingPrices, badge])

	return (
		<FormControl component='fieldset' className={`${Styles.shippingMethods} ${className}`}>
			<InputLabel id='shipping-methods-label-inp'>
				{lang.components.products.checkoutInputs[0]}
			</InputLabel>
			<Select
				onChange={handleMethods}
				labelId='shipping-methods-label'
				id='shipping-methods'
				defaultValue={
					shippingPrices ? `${shippingPrices[0].name} - ${badge} ${shippingPrices[0].price}` : ''
				}
				value={(value as number) || ''}>
				{shippingPrices?.map((sMethod: ShippingPrice, key: number) => (
					<MenuItem
						value={`${sMethod.name} - ${badge} ${sMethod.price}`}
						key={`shipping_cart_method_${key}`}>
						{sMethod.name} - {badge} {sMethod.price}
					</MenuItem>
				))}
			</Select>
		</FormControl>
	)
}

export default ShippingMethods
