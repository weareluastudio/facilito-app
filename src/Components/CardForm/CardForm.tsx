// REACT
import React, { useEffect, useState } from 'react'

// COMPONENTES
import Cards from 'react-credit-cards'

// MATERIAL
import InputAdornment from '@material-ui/core/InputAdornment'
import TextField from '@material-ui/core/TextField'

// ICONOS
import Person from '@material-ui/icons/Person'
import CreditCard from '@material-ui/icons/CreditCard'
import Lock from '@material-ui/icons/Lock'

// STYLES
import Styles from './CardForm.module.scss'
import 'react-credit-cards/lib/styles.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

interface CardData {
	cvc: string
	expiry: string
	focus: string
	name: string
	number: string
}

// PROPS
interface CardFormProps {
	amount: string
	onChange: (data: CardPointeData) => unknown
}

const CardForm = (props: CardFormProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [state, setState] = useState<CardData>({
		cvc: '',
		expiry: '',
		focus: '',
		name: '',
		number: '',
	})

	// FOCUS EN INPUT
	const handleInputFocus = (optName?: string) => (ev: React.FocusEvent<HTMLInputElement>) => {
		// ASIGNAR VALOR
		const { name } = ev.target

		// ACTUALIZAR
		setState((prevState: CardData) => ({ ...prevState, focus: optName || name }))
	}

	// CAMBIAR INPUT
	const handleInputChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
		// ASIGNAR VALOR
		const { name, value } = ev.target

		// ACTUALIZAR
		setState((prevState: CardData) => ({ ...prevState, [name]: value }))
	}

	// INPUT DE FECHA
	const handleExpiry = (isMonth: boolean) => (ev: React.ChangeEvent<HTMLInputElement>) => {
		// VALOR
		ev.persist()
		const value = parseInt(ev.target.value, 10)
		let formatValue: string = ''
		if (value < 10) formatValue = `0${value}`
		else formatValue = value ? value.toString() : ''

		// ACTUALIZAR
		setState((prevData: CardData) => {
			const prevExpiry = prevData.expiry.split('/')
			const newExpiry = isMonth
				? `${formatValue || '00'}/${prevExpiry[1] || '00'}`
				: `${prevExpiry[0] || '00'}/${formatValue || '00'}`
			return { ...prevData, expiry: newExpiry }
		})
	}

	// ENVIAR DATOS
	useEffect(() => {
		const tmpData = { ...state }

		// ARREGLAR
		tmpData.expiry = tmpData.expiry.replace('/', '')
		tmpData.number = tmpData.number.replace(/ /g, '')
		props.onChange({
			name: tmpData.name,
			cvv2: tmpData.cvc,
			account: tmpData.number,
			expiry: tmpData.expiry,
			amount: props.amount,
		})
	}, [state, props])

	return (
		<div>
			<div className={Styles.container}>
				<Cards
					cvc={state.cvc}
					expiry={state.expiry}
					// @ts-ignore
					focused={state.focus}
					name={state.name}
					number={state.number}
				/>
				<form>
					<TextField
						fullWidth
						variant='outlined'
						type='text'
						name='name'
						label={lang.form.cart.fields[0]}
						placeholder='John Doe'
						onChange={handleInputChange}
						onFocus={handleInputFocus()}
						InputProps={{
							startAdornment: (
								<InputAdornment position='start'>
									<Person color='primary' />
								</InputAdornment>
							),
						}}
					/>
					<TextField
						fullWidth
						variant='outlined'
						type='tel'
						name='number'
						label={lang.form.cart.fields[1]}
						placeholder='4988 4388 4388 4305'
						onChange={handleInputChange}
						onFocus={handleInputFocus()}
						InputProps={{
							startAdornment: (
								<InputAdornment position='start'>
									<CreditCard color='primary' />
								</InputAdornment>
							),
						}}
					/>
					<div className={Styles.security}>
						<TextField
							fullWidth
							variant='outlined'
							type='tel'
							inputProps={{
								maxLength: 2,
							}}
							name='month'
							onChange={handleExpiry(true)}
							onFocus={handleInputFocus('expiry')}
							label={lang.form.cart.fields[2]}
							placeholder='MM'
						/>
						<TextField
							fullWidth
							variant='outlined'
							type='tel'
							inputProps={{
								maxLength: 2,
							}}
							onChange={handleExpiry(false)}
							name='year'
							onFocus={handleInputFocus('expiry')}
							label={lang.form.cart.fields[3]}
							placeholder='YY'
						/>
						<TextField
							fullWidth
							variant='outlined'
							type='tel'
							inputProps={{
								maxLength: 4,
							}}
							name='cvc'
							label={lang.form.cart.fields[4]}
							placeholder='123'
							onChange={handleInputChange}
							onFocus={handleInputFocus()}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<Lock color='primary' />
									</InputAdornment>
								),
							}}
						/>
					</div>
				</form>
			</div>
		</div>
	)
}

export default CardForm
