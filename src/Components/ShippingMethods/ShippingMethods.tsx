// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './ShippingMethods.module.scss'

// ICONOS
import LocalShipping from '@material-ui/icons/LocalShipping'
import Delete from '@material-ui/icons/Delete'
import Add from '@material-ui/icons/Add'

// HOOKS
import { useStrings, useBadge } from 'Hooks/Context'

// COMPONENTES
import InputAdornment from '@material-ui/core/InputAdornment'
import IconButton from '@material-ui/core/IconButton'
import TextField from '@material-ui/core/TextField'

interface ShippingPriceItem {
	[id: number]: ShippingPrice
}

// PROPIEDADES
interface ShippingMethodsProps {
	onChange: (shippingsList: ShippingPrice[]) => unknown
	defaultList?: ShippingPrice[]
}

const ShippingMethods = ({ onChange, defaultList }: ShippingMethodsProps) => {
	// BADGE
	const badge = useBadge()

	// SHIPPINGS
	const [shippingsList, setShippingsList] = useState<ShippingPriceItem>(
		defaultList?.length
			? Object.fromEntries(
					defaultList.map((shipping: ShippingPrice, index: number) => [index, shipping])
			  )
			: {
					0: {
						name: '',
						price: 0,
					},
			  }
	)

	// ASIGNAR VALORES
	const setShippingValue = (id: number, name: string) => (
		ev: React.ChangeEvent<HTMLInputElement>
	) => {
		const { value } = ev.target
		setShippingsList((prevList: ShippingPriceItem) => {
			// COPIA
			const newList: ShippingPriceItem = { ...prevList }

			// ASIGNAR
			newList[id] = { ...newList[id], [name]: name === 'name' ? value : +value }

			// ACTUALIZAR
			return newList
		})
	}

	// AGREGAR INPUTS
	const addShipping = () => {
		setShippingsList((prevList: ShippingPriceItem) => {
			const newList: ShippingPriceItem = { ...prevList }
			newList[Math.random()] = { name: '', price: 0 }
			return newList
		})
	}

	// BORRAR SHIPPING
	const deleteShipping = (id: number) => () => {
		setShippingsList((prevList: ShippingPriceItem) => {
			const newList: ShippingPriceItem = { ...prevList }
			delete newList[id]
			return newList
		})
	}

	// STRINGS
	const lang = useStrings()

	// ENVIAR CAMBIOS
	useEffect(() => {
		onChange(Object.values(shippingsList).filter((shipping: ShippingPrice) => shipping.name !== ''))
	}, [onChange, shippingsList])

	return (
		<>
			<div className={Styles.container}>
				{Object.keys(shippingsList).map((shippingId: string, index: number) => (
					<div className={Styles.input} key={shippingId}>
						<TextField
							placeholder='Delivery'
							variant='outlined'
							value={shippingsList[+shippingId].name || ''}
							onChange={setShippingValue(+shippingId, 'name')}
							label={lang.components.products.shippingLabel}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<LocalShipping color='primary' />
									</InputAdornment>
								),
							}}
						/>
						<TextField
							placeholder='0.00'
							type='number'
							variant='outlined'
							value={shippingsList[+shippingId].price || ''}
							onChange={setShippingValue(+shippingId, 'price')}
							label={lang.components.products.shippingPriceLabel}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<span>{badge.trim() === 'GTQ' ? 'Q' : badge.trim().charAt(0)}</span>
									</InputAdornment>
								),
							}}
						/>
						<IconButton
							disabled={index === 0}
							onClick={index > 0 ? deleteShipping(+shippingId) : undefined}>
							<Delete />
						</IconButton>

						<IconButton onClick={addShipping}>
							<Add />
						</IconButton>
					</div>
				))}
			</div>
		</>
	)
}

export default ShippingMethods
