// REACT
import React, { useEffect } from 'react'

// ESTILOS
import Styles from './FormSummary.module.scss'

// HOOKS
import { useBadge, useStrings } from 'Hooks/Context'

// COMPONENTES
import PayMethods from 'Components/ProductSidebar/Components/PayMethods/PayMethods'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'

// PROPS
interface FormSummaryProps {
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	setFieldValue: (name: string, value: string | null) => unknown
	productsCounter: number
	payMethodValue: any
	totalPrice: number
	cartItems: number
	formData?: Form
}

const FormSummary = (props: FormSummaryProps) => {
	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

	// ENVIAR PRECIO TOTAL
	const { totalPrice, setFieldValue } = props
	useEffect(() => {
		if (totalPrice === 0) setFieldValue && setFieldValue('total', null)
		else setFieldValue && setFieldValue('total', `${badge} ${totalPrice.toFixed(2)}`)
	}, [totalPrice, setFieldValue, badge])

	if (totalPrice > 0)
		return (
			<div className={Styles.jagged}>
				<h2>{lang.form.summary.title}</h2>
				<ul>
					<li>
						<span>{lang.form.summary.desc}</span>
						<span>{lang.form.summary.products}</span>
					</li>
					<li>
						<span onClick={props.handleDrawer(true)}>
							{lang.form.summary.items} ({props.cartItems})
						</span>
						<span>{props.productsCounter}</span>
					</li>
				</ul>

				<PayMethods
					value={props.payMethodValue}
					setFieldValue={props.setFieldValue}
					className={Styles.payMethods}
				/>

				{props.formData?.checkout?.showTaxes && (
					<p>
						<InfoOutlined />
						{lang.form.summary.taxes}
					</p>
				)}

				<div className={Styles.totalPrice}>
					<span>{lang.form.summary.orderTotal}</span>
					<span>
						{props.formData?.badge} {totalPrice.toFixed(2)}
					</span>
				</div>
			</div>
		)
	else return null
}

export default FormSummary
