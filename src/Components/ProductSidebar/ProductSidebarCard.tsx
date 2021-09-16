// REACT
import React from 'react'

// HELPERS
import removeProducts from 'Views/Form/Helpers/Products'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'

// ICONOS
import Remove from '@material-ui/icons/Remove'

// ESTILOS
import Styles from './ProductSidebar.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// PROPS
interface ProductSidebarProps {
	setFieldValue: (field: string, value: any) => void
	productsCounter: number
	totalPrice: string
	formData?: Form
	values: any
}

const ProductSidebarList = (props: ProductSidebarProps) => {
	// STRINGS
	const lang = useStrings()

	return (
		<>
			<p>
				{lang.form.cart.desc} ({props.productsCounter})
			</p>
			<div className={Styles.shopProductList}>
				{props.totalPrice &&
					Object.keys(props.values).map((resp: string, key: number) => {
						if (resp.startsWith('product')) {
							if (typeof props.values[resp] === 'object')
								return props.values[resp].map((product: string[], index: number) => {
									return (
										<div className={Styles.shopProductRow} key={`product_cart_${key}_${index}`}>
											<img src={product[2]} alt='Product' />
											<div>
												{product[7] && <span>{product[7]}</span>}
												<span>{product[0]}</span>
												<strong>
													{props.formData?.badge} {parseFloat(product[1]).toFixed(2)}
												</strong>
												<div className={Styles.shopProductExtra}>
													{props.values[`extras_${resp}`]
														? props.values[`extras_${resp}`][index].map(
																(extra: ExtendExtraOpt, extraIndex: number) => (
																	<>
																		{props.values[`extras_${resp}`] ? (
																			extraIndex == 0 ? (
																				<strong>{extra.title}</strong>
																			) : extra.title !=
																			  props.values[`extras_${resp}`][index][
																					Math.max(0, extraIndex - 1)
																			  ].title ? (
																				<strong>
																					<br />
																					{extra.title}
																				</strong>
																			) : null
																		) : null}
																		<span key={`extra_${resp}_${extraIndex}`}>+ {extra?.name}</span>
																	</>
																)
														  )
														: null}
												</div>
											</div>
											<IconButton
												onClick={removeProducts(props.values, index, resp, props.setFieldValue)}>
												<Remove />
											</IconButton>
										</div>
									)
								})
							else return null
						} else return null
					})}
			</div>
		</>
	)
}

export default ProductSidebarList
