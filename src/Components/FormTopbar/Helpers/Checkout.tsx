// STRINGS
import React from 'react'
import { En } from 'Env/Strings'

// ESTILOS
import Styles from '../FormTopbar.module.scss'

// COMPONENTES
import ShippingMethods from 'Components/ShippingMethods/ShippingMethods'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import InputAdornment from '@material-ui/core/InputAdornment'
import FormControl from '@material-ui/core/FormControl'
import FormGroup from '@material-ui/core/FormGroup'
import TextField from '@material-ui/core/TextField'
import Checkbox from '@material-ui/core/Checkbox'
import Button from '@material-ui/core/Button'

// ICONOS
import CreditCard from '@material-ui/icons/CreditCard'
import Motorcycle from '@material-ui/icons/Motorcycle'
import MoneyOff from '@material-ui/icons/MoneyOff'

export const showCheckoutAlert = (
	checkoutOptions: FormCheckout | undefined,
	lang: En,
	badge: string,
	onChangeCheckoutOptions?: (options: FormCheckout) => unknown
) => {
	// DEFAULT PROPS
	const checkoutSettings: FormCheckout = checkoutOptions || {
		allowSelectCategory: false,
		showcaseMode: false,
		showSearch: false,
		shippingNotIncluded: false,
		minimumPurchase: 0,
		taxesPercentage: 0,
		cardPercentage: 0,
		taxesNotIncluded: false,
		noEmptyCart: true,
	}

	// GUARDAR MÉTODOS DE ENVÍO
	const saveCheckoutShippings = (shippingsList: ShippingPrice[]) =>
		(checkoutSettings.shippingPrices = shippingsList)

	// GUARDAR CHECKS
	const handleCheckoutSettings = (name: string) => (_ev: React.ChangeEvent<{}>, checked: boolean) =>
		(checkoutSettings[name] = checked)

	// GUARDAR INPUTS
	const saveCheckoutInputs = (ev: React.ChangeEvent<HTMLInputElement>) =>
		(checkoutSettings[ev.target.name] = +ev.target.value)

	// ALERTA DE MÉTODOS DE ENVÍO
	const shippingMethods = () =>
		window.Alert({
			title: lang.components.products.checkoutInputs[0],
			body: lang.components.products.shippingAlert,
			onHide: () =>
				setTimeout(
					() => showCheckoutAlert(checkoutOptions, lang, badge, onChangeCheckoutOptions),
					300
				),
			onConfirm: () => onChangeCheckoutOptions && onChangeCheckoutOptions(checkoutSettings),
			type: 'confirm',
			cancelBtn: <></>,
			customElements: (
				<ShippingMethods
					defaultList={checkoutSettings.shippingPrices}
					onChange={saveCheckoutShippings}
				/>
			),
		})

	window.Alert({
		...lang.components.products.checkoutAlert,
		type: 'confirm',
		maxWidth: 484,
		onHide: () => window.hideAlert(),
		onConfirm: () => onChangeCheckoutOptions && onChangeCheckoutOptions(checkoutSettings),
		customElements: (
			<div style={{ marginTop: '15px' }}>
				<FormControl component='fieldset' className={Styles.checkoutOptions}>
					<FormGroup className={Styles.checkoutInputs}>
						<Button
							onClick={shippingMethods}
							variant='contained'
							color='primary'
							startIcon={<Motorcycle />}>
							{lang.components.products.checkoutInputs[0]}
						</Button>
						<TextField
							label={lang.components.products.checkoutInputs[1]}
							variant='outlined'
							fullWidth
							type='number'
							placeholder='0%'
							name='taxesPercentage'
							defaultValue={checkoutSettings.taxesPercentage || ''}
							onChange={saveCheckoutInputs}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<MoneyOff color='primary' />
									</InputAdornment>
								),
							}}
						/>
						<TextField
							label={lang.components.products.checkoutInputs[2]}
							variant='outlined'
							fullWidth
							type='number'
							placeholder='3%'
							name='cardPercentage'
							defaultValue={checkoutSettings.cardPercentage || ''}
							onChange={saveCheckoutInputs}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<CreditCard color='primary' />
									</InputAdornment>
								),
							}}
						/>
						<TextField
							style={{ marginTop: '15px' }}
							label={lang.components.products.checkoutInputs[3]}
							variant='outlined'
							fullWidth
							type='number'
							placeholder='0.00'
							name='minimumPurchase'
							defaultValue={checkoutSettings.minimumPurchase || ''}
							onChange={saveCheckoutInputs}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<span>{badge.trim() === 'GTQ' ? 'Q' : badge.trim().charAt(0)}</span>
									</InputAdornment>
								),
							}}
						/>
					</FormGroup>
					<FormGroup className={Styles.checkoutChecks}>
						<FormControlLabel
							control={
								<Checkbox
									onChange={handleCheckoutSettings('showcaseMode')}
									defaultChecked={checkoutSettings.showcaseMode}
								/>
							}
							label={lang.components.products.checkoutOptions[0]}
						/>
						<FormControlLabel
							control={
								<Checkbox
									onChange={handleCheckoutSettings('showSearch')}
									defaultChecked={checkoutSettings.showSearch}
								/>
							}
							label={lang.components.products.checkoutOptions[1]}
						/>
						<FormControlLabel
							control={
								<Checkbox
									onChange={handleCheckoutSettings('allowSelectCategory')}
									defaultChecked={checkoutSettings.allowSelectCategory}
								/>
							}
							label={lang.components.products.checkoutOptions[2]}
						/>
						<FormControlLabel
							control={
								<Checkbox
									onChange={handleCheckoutSettings('taxesNotIncluded')}
									defaultChecked={checkoutSettings.taxesNotIncluded}
								/>
							}
							label={lang.components.products.checkoutOptions[3]}
						/>
						<FormControlLabel
							control={
								<Checkbox
									onChange={handleCheckoutSettings('shippingNotIncluded')}
									defaultChecked={checkoutSettings.shippingNotIncluded}
								/>
							}
							label={lang.components.products.checkoutOptions[4]}
						/>
					</FormGroup>
				</FormControl>
			</div>
		),
	})
}
