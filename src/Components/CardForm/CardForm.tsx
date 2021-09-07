// REACT
import React, { useEffect, useState } from 'react'

// COMPONENTES
import Cards from 'react-credit-cards'
import ReCAPTCHA from 'react-google-recaptcha'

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
	onChange: (data: CardPointeData, captchaToken: string | null) => unknown
}

const CardForm = (props: CardFormProps) => {
	// STRINGS
	const lang = useStrings()

	// ESTADO
	const [captchaToken, setCaptchaToken] = useState<string | null>(null)
	const [expiry, setExpiry] = useState<string[]>(['', ''])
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
		const newValue = name == 'number' ? value.substr(0, 16).trim() : value

		// ACTUALIZAR
		setState((prevState: CardData) => ({ ...prevState, [name]: newValue }))
	}

	// INPUT DE FECHA
	const handleExpiry = (isMonth: boolean) => (ev: React.ChangeEvent<HTMLInputElement>) => {
		// VALOR
		const value = Math.min(isMonth ? 12 : 100, Math.max(0, +ev.target.value))
		let formatValue: string = value.toString().padStart(2, '0')

		// ACTUALIZAR
		setExpiry((prevData: string[]) => {
			const copy = [...prevData]
			copy[isMonth ? 0 : 1] = value.toString().padStart(2, '0')
			return copy
		})

		// ACTUALIZAR DATOS DE TARJETA
		setState((prevCard: CardData) => ({
			...prevCard,
			expiry: `${isMonth ? formatValue : expiry[0]}/${!isMonth ? formatValue : expiry[1]}`,
		}))
	}

	// ENVIAR DATOS
	useEffect(() => {
		const tmpData = { ...state }

		// ARREGLAR
		tmpData.expiry = tmpData.expiry.replace('/', '')
		tmpData.number = tmpData.number.replace(/ /g, '')

		// ENVIAR
		props.onChange(
			{
				name: tmpData.name,
				cvv2: tmpData.cvc,
				account: tmpData.number,
				expiry: tmpData.expiry,
				amount: props.amount,
			},
			captchaToken
		)
	}, [state, props, captchaToken])

	return (
		<div>
			<div className={Styles.container}>
				<div className={Styles.cardContainer}>
					<Cards
						cvc={state.cvc}
						expiry={state.expiry}
						// @ts-ignore
						focused={state.focus}
						name={state.name}
						number={state.number}
					/>
					<ReCAPTCHA
						sitekey='6Ld-on8aAAAAAIlp_lmkZpEU7Bj0DKMeKOtY2oNU'
						onChange={setCaptchaToken}
					/>
				</div>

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
						type='number'
						name='number'
						value={state.number}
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
							type='number'
							name='month'
							value={expiry[0]}
							onChange={handleExpiry(true)}
							onFocus={handleInputFocus('expiry')}
							label={lang.form.cart.fields[2]}
							placeholder='MM'
						/>
						<TextField
							fullWidth
							variant='outlined'
							type='number'
							value={expiry[1]}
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
