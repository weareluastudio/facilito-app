// REACT
import React, { RefObject, useRef } from 'react'

// ESTILOS
import Styles from './Form.module.scss'

// ICONS
import ShoppingCart from '@material-ui/icons/ShoppingCart'
import Remove from '@material-ui/icons/Remove'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer'
import FormControl from '@material-ui/core/FormControl'
import RadioGroup from '@material-ui/core/RadioGroup'
import IconButton from '@material-ui/core/IconButton'
import FormLabel from '@material-ui/core/FormLabel'
import Button from '@material-ui/core/Button'
import Radio from '@material-ui/core/Radio'

// COMPONENTES
import FormComponent from 'FormComponents/ClientVersion/FormComponent'
import MultipleInput from 'FormComponents/ClientVersion/MultipleInput'

// FORMIK
import { Form, Formik, FormikProps } from 'formik'

// HOOKS
import { useStrings } from 'Hooks/Context'

// SCHEMA
import { getInitialValues, getValidation } from './ValidationSchema'
import { useTheme } from '@material-ui/core/styles'
import Badge from '@material-ui/core/Badge'

// PROPIEDADES
interface FormikFormProps {
	formData: Form | undefined
	sendFormEvent: (data: any) => any
	openDrawer: boolean
	handleDrawer: (open: boolean) => any
}

// REMOVER PRODUCTO
const removeProducts = (
	values: any,
	index: number,
	key: string,
	setFieldValue: (name: string, value: any) => any
) => () => {
	// PRODUCTOS
	let products = values[key]

	if (typeof products === 'object') {
		// FILTRAR PRODUCTOS
		products = products.filter((_pr: string, pIndex: number) => pIndex !== index)

		// PRECIO TOTAL
		const totalPrice = products
			.map((productVal: number[]) => productVal[1])
			.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

		// EXTRAS
		let extras = values[`extras_${key}`]
		if (extras && typeof extras === 'object') {
			extras = extras.filter((_ex: string, pIndex: number) => pIndex !== index)
		}

		setFieldValue(key, products)
		setFieldValue(`summary_${key}`, totalPrice)
		setFieldValue(`extras_${key}`, extras)
	}
}

const FormikForm = (props: FormikFormProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// REFERENCIAS
	const submitButton: RefObject<HTMLButtonElement> = useRef(null)

	// SUBMIT 2
	const clickOnSubmit = () => {
		if (submitButton.current) submitButton.current.click()
	}

	if (props.formData)
		return (
			<Formik
				initialValues={getInitialValues(
					props.formData?.components,
					props.formData?.includePersonalData
				)}
				validationSchema={getValidation(
					props.formData?.components,
					props.formData?.includePersonalData,
					lang
				)}
				onSubmit={props.sendFormEvent}>
				{(formikProps: FormikProps<any>) => {
					// FORM PROPS
					const {
						values,
						touched,
						errors,
						handleBlur,
						handleChange,
						isSubmitting,
						setFieldValue,
					} = formikProps

					// CALCULAR PRECIO TOTAL
					const totalPrice: number = Object.keys(values)
						.map((resp: string) => {
							if (resp.startsWith('summary')) return values[resp]
							else return 0
						})
						.reduce((price: number, nextPrice: number) => price + nextPrice)

					// RECORRER COMPONENTES
					const componentsList = props.formData?.components.map((cProps: BlockComponent) => {
						const id = `${cProps.name}_${cProps.id}`

						if (cProps.name !== 'multiple')
							return (
								<FormComponent
									{...cProps}
									// @ts-ignore
									helper={errors[id] && touched[id] ? errors[id] : cProps.helper}
									error={errors[id] && touched[id] ? true : false}
									setFieldValue={setFieldValue}
									onChange={handleChange}
									onBlur={handleBlur}
									value={values[id]}
									formValues={values}
									key={id}
									badge={props.formData?.badge}
								/>
							)
						else if (props.formData)
							return (
								<MultipleInput
									personalOptions={props.formData?.includePersonalData}
									errors={errors}
									values={values}
									touches={touched}
									onChange={handleChange}
									onBlur={handleBlur}
									key={id}
								/>
							)
					})

					// CONTADOR DE PRODUCTOS
					let cartItems = 0
					const productsCounterMap: number[] = Object.keys(values)
						.map((resp: string) => {
							if (resp.startsWith('product')) {
								if (typeof values[resp] === 'object') {
									// OBTENER CANTIDAD
									const respVals = [...values[resp]]
									cartItems += respVals.length
									const counts = respVals.map((product: string[]) =>
										parseInt(product[0].substr(0, product[0].indexOf('x') - 1))
									)
									return counts
								} else return false
							} else return false
						})
						.filter(Boolean)
						.flat() as number[]

					const productsCounter = productsCounterMap.reduce(
						(prevCount: number, nextCount: number) => prevCount + nextCount,
						0
					)

					return (
						<Form className={Styles.form}>
							<div>
								{/* SHOPPING CART */}
								{props.formData?.components.some((component: BlockComponent) =>
									component.name.startsWith('product')
								) && (
									<Badge
										color='secondary'
										badgeContent={productsCounter}
										overlap='circle'
										className={Styles.shoppingBadge}>
										<IconButton
											onClick={props.handleDrawer(true)}
											className={Styles.shoppingButton}
											style={{ backgroundColor: theme.palette.primary.main }}>
											<ShoppingCart />
										</IconButton>
									</Badge>
								)}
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
													{lang.form.cart.name} {values['personal_name_0'] || lang.form.cart.guest}
												</p>
											</div>
										</div>

										{/* RESUMEN DE PRODUCTOS */}
										<p>
											{lang.form.cart.desc} ({productsCounter})
										</p>
										<div className={Styles.shopProductList}>
											{totalPrice > 0 &&
												Object.keys(values).map((resp: string, key: number) => {
													if (resp.startsWith('product')) {
														if (typeof values[resp] === 'object')
															return values[resp].map((product: string[], index: number) => (
																<div
																	className={Styles.shopProductRow}
																	key={`product_cart_${key}_${index}`}>
																	<img src={product[2]} alt='Product' />
																	<div>
																		<span>{product[0]}</span>
																		<strong>
																			{props.formData?.badge} {parseFloat(product[1]).toFixed(2)}
																		</strong>
																		<div className={Styles.shopProductExtra}>
																			{values[`extras_${resp}`]
																				? values[`extras_${resp}`][
																						index
																				  ].map((extra: Extra, extraIndex: number) => (
																						<span key={`extra_${resp}_${extraIndex}`}>
																							+ {extra?.title}
																						</span>
																				  ))
																				: null}
																		</div>
																	</div>
																	<IconButton
																		onClick={removeProducts(values, index, resp, setFieldValue)}>
																		<Remove />
																	</IconButton>
																</div>
															))
														else return null
													} else return null
												})}
										</div>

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
												{totalPrice.toFixed(2)}
											</span>
										</div>

										{/* BOTÓN DE ENVIAR */}
										<Button
											type='submit'
											variant='contained'
											color='primary'
											disabled={isSubmitting}
											onClick={clickOnSubmit}
											className={Styles.shopSubmit}>
											{lang.form.submit}
										</Button>
									</div>
								</SwipeableDrawer>
								{componentsList}
								{totalPrice > 0 && (
									<div className={Styles.jagged}>
										<h2>{lang.form.summary.title}</h2>
										<ul>
											<li>
												<span>{lang.form.summary.desc}</span>
												<span>{lang.form.summary.products}</span>
											</li>
											<li>
												<span onClick={props.handleDrawer(true)}>
													{lang.form.summary.items} ({cartItems})
												</span>
												<span>{productsCounter}</span>
											</li>
										</ul>

										<div className={Styles.totalPrice}>
											<span>{lang.form.summary.orderTotal}</span>
											<span>
												{props.formData?.badge}
												{totalPrice.toFixed(2)}
											</span>
										</div>
									</div>
								)}
							</div>
							<Button
								type='submit'
								variant='contained'
								color='primary'
								ref={submitButton}
								disabled={isSubmitting}
								className={Styles.submit}>
								{lang.form.submit}
							</Button>
						</Form>
					)
				}}
			</Formik>
		)
	else return <></>
}

export default FormikForm
