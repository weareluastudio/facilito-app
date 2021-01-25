// REACT
import React from 'react'

// ESTILOS
import Styles from './ProductSidebar.module.scss'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer'
import FormControl from '@material-ui/core/FormControl'
import RadioGroup from '@material-ui/core/RadioGroup'
import FormLabel from '@material-ui/core/FormLabel'
import Button from '@material-ui/core/Button'
import Radio from '@material-ui/core/Radio'

// ICONS
import ShoppingCart from '@material-ui/icons/ShoppingCart'

// HOOKS
import { useStrings } from 'Hooks/Context'
import ProductSidebarList from './ProductSidebarCard'

// PROPS
interface ProductSidebarProps {
	setFieldValue: (field: string, value: any) => void
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	productsCounter: number
	clickOnSubmit: EmptyFunction
	isSubmitting: boolean
	openDrawer: boolean
	totalPrice: number
	formData?: Form
	values: any
}

const ProductSidebar = (props: ProductSidebarProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<SwipeableDrawer
			anchor='right'
			open={props.openDrawer}
			onClose={props.handleDrawer(false)}
			onOpen={props.handleDrawer(true)}>
			<div className={Styles.shopDrawer}>
				{/* HEADER */}
				<div className={Styles.shopHeader}>
					<ShoppingCart />
					<div>
						<strong>{lang.form.cart.title}</strong>
						<p>
							{lang.form.cart.name} {props.values['personal_name_0'] || lang.form.cart.guest}
						</p>
					</div>
				</div>

				{/* RESUMEN DE PRODUCTOS */}
				<ProductSidebarList
					productsCounter={props.productsCounter}
					setFieldValue={props.setFieldValue}
					totalPrice={props.totalPrice}
					formData={props.formData}
					values={props.values}
				/>

				{/* MÉTODOS DE PAGO */}
				<FormControl component='fieldset' className={Styles.shopPayMethods}>
					<FormLabel component='legend'>{lang.form.cart.payTitle}</FormLabel>
					<RadioGroup aria-label='methods' name='methods'>
						{lang.form.cart.pay.map((pMethod: string, key: number) => (
							<FormControlLabel
								key={`product_cart_method_${key}`}
								control={<Radio color='primary' />}
								label={pMethod}
							/>
						))}
					</RadioGroup>
				</FormControl>

				{/* TOTAL */}
				<div className={Styles.totalPrice}>
					<span>{lang.form.summary.orderTotal}</span>
					<span>
						{props.formData?.badge}
						{props.totalPrice.toFixed(2)}
					</span>
				</div>

				{/* BOTÓN DE ENVIAR */}
				<Button
					type='submit'
					variant='contained'
					color='primary'
					disabled={props.isSubmitting}
					onClick={props.clickOnSubmit}
					className={Styles.shopSubmit}>
					{lang.form.submit}
				</Button>
			</div>
		</SwipeableDrawer>
	)
}

export default ProductSidebar
