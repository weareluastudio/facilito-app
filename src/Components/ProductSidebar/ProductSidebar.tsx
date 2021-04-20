// REACT
import React from 'react'

// ESTILOS
import Styles from './ProductSidebar.module.scss'

// MATERIAL
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer'
import Button from '@material-ui/core/Button'

// ICONS
import ShoppingCart from '@material-ui/icons/ShoppingCart'
import CreditCard from '@material-ui/icons/CreditCard'
import MoneyOff from '@material-ui/icons/MoneyOff'

// HOOKS
import { useStrings, useBadge } from 'Hooks/Context'
import ProductSidebarList from './ProductSidebarCard'

// COMPONENTES
import PayMethods from './Components/PayMethods/PayMethods'
import ShippingMethods from './Components/ShippingMethods/ShippingMethods'

// PROPS
interface ProductSidebarProps {
	setFieldValue: (field: string, value: any) => void
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	productsCounter: number
	clickOnSubmit: EmptyFunction
	isSubmitting: boolean
	openDrawer: boolean
	totalPrice: string
	formData?: Form
	values: any
}

const ProductSidebar = (props: ProductSidebarProps) => {
	// STRINGS
	const lang = useStrings()
	const badge = useBadge()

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

				{/* PRECIO DE IMPUESTOS */}
				{props.formData?.checkout?.taxesPercentage &&
					props.formData?.checkout?.taxesPercentage > 0 && (
						<div className={Styles.taxOrPercentage}>
							<MoneyOff />
							<span>{lang.components.products.checkoutInputs[1]}</span>{' '}
							{
								<span>
									+ {badge}{' '}
									{props.values['taxesPrice'] ? props.values['taxesPrice'].toFixed(2) : '0.00'}
								</span>
							}
						</div>
					)}

				{/* PRECIO DE TARJETA */}
				{props.values['payMethod'] === lang.form.cart.pay[1] &&
					props.formData?.checkout?.cardPercentage &&
					props.formData?.checkout?.cardPercentage > 0 && (
						<div className={Styles.taxOrPercentage}>
							<CreditCard />
							<span>{lang.components.products.checkoutInputs[2]}</span>{' '}
							{
								<span>
									+ {badge}{' '}
									{props.values['cardPrice'] ? props.values['cardPrice'].toFixed(2) : '0.00'}
								</span>
							}
						</div>
					)}

				{/* MÉTODOS DE PAGO */}
				{props.formData?.checkout?.shippingPrices?.length !== 0 && (
					<ShippingMethods
						className={Styles.shippingOrPayMethod}
						shippingPrices={props.formData?.checkout?.shippingPrices}
						setFieldValue={props.setFieldValue}
						value={props.values['shippingMethod']}
					/>
				)}
				<PayMethods
					setFieldValue={props.setFieldValue}
					value={props.values['payMethod']}
					className={Styles.shippingOrPayMethod}
				/>

				{/* TOTAL */}
				<div className={Styles.totalPrice}>
					<span>{lang.form.summary.orderTotal}</span>
					<span>{props.totalPrice || `${props.formData?.badge} 0.00`}</span>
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
