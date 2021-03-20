// REACT
import React, { RefObject, useRef } from 'react'

// ESTILOS
import Styles from '../Form.module.scss'

// ICONS
import ShoppingCart from '@material-ui/icons/ShoppingCart'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import { useTheme } from '@material-ui/core/styles'
import Button from '@material-ui/core/Button'
import Badge from '@material-ui/core/Badge'

// COMPONENTES
import ProductSidebar from 'Components/ProductSidebar/ProductSidebar'
import FormSummary from 'Components/FormSummary/FormSummary'

// FORMIK
import { Form, Formik, FormikProps } from 'formik'

// HOOKS
import { useStrings } from 'Hooks/Context'

// SCHEMA
import { getInitialValues, getValidation } from '../Helpers/ValidationSchema'

// COMPONENTES
import FormComponentsList from './FormComponentsList'
import { getProductsCounter, getTotalPrice } from '../Helpers/Tools'

// PROPIEDADES
interface FormikFormProps {
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	sendFormEvent: (data: unknown, reset: () => unknown) => void
	formData: Form | undefined
	openDrawer: boolean
	products: Product[]
}

const FormikForm = (props: FormikFormProps) => {
	// STRINGS
	const lang = useStrings()

	// TEMA
	const theme = useTheme()

	// REFERENCIAS
	const submitButton: RefObject<HTMLButtonElement> = useRef(null)

	// REFERENCIA DEL FORMULARIO
	const formRef: React.MutableRefObject<FormikProps<any> | null> = useRef(null)

	// SUBMIT 2
	const clickOnSubmit = () => submitButton.current && submitButton.current.click()

	// RESET DE BOTÓN
	const resetForm = () => formRef.current?.setSubmitting(false)

	// ALERTA DE PRODUCTOS
	const handleProductsErrors = (data: any) => {
		props.sendFormEvent(data, resetForm)
	}

	if (props.formData) {
		// INITIAL VALUES
		const initial = getInitialValues(
			props.formData?.components,
			props.formData?.includePersonalData
		)

		// SCHEMA DE VALIDACIÓN
		const validation = getValidation(
			props.formData?.components,
			props.formData?.includePersonalData,
			lang
		)
		return (
			<Formik
				innerRef={(ref) => (formRef.current = ref)}
				initialValues={initial}
				validationSchema={validation}
				onSubmit={handleProductsErrors}>
				{(formikProps: FormikProps<any>) => {
					// CALCULAR PRECIO TOTAL
					const totalPrice: number = getTotalPrice(formikProps.values)

					// CONTADOR DE PRODUCTOS
					const productsCounter: [number, number] = getProductsCounter(formikProps.values)

					return (
						<Form className={Styles.form}>
							<div>
								{/* BOTÓN SHOPPING CART */}
								{props.formData?.components.some((component: BlockComponent) =>
									component.name.startsWith('product')
								) && (
									<Badge
										color='secondary'
										badgeContent={productsCounter[1]}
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

								{/* DRAWER DE PRODUCTOS */}
								<ProductSidebar
									setFieldValue={formikProps.setFieldValue}
									handleDrawer={props.handleDrawer}
									productsCounter={productsCounter[1]}
									clickOnSubmit={clickOnSubmit}
									isSubmitting={formikProps.isSubmitting}
									openDrawer={props.openDrawer}
									totalPrice={totalPrice}
									formData={props.formData}
									values={formikProps.values}
								/>

								{/* COMPONENTES */}
								<FormComponentsList
									{...formikProps}
									formData={props.formData}
									productsList={props.products}
								/>

								{/* RESUMEN DE ORDEN */}
								{totalPrice > 0 && (
									<FormSummary
										setFieldValue={formikProps.setFieldValue}
										handleDrawer={props.handleDrawer}
										totalPrice={totalPrice}
										formValues={formikProps.values}
										cartItems={productsCounter[0]}
										formData={props.formData}
										payMethodValue={formikProps.values['payMethod']}
										shippingMethodValue={formikProps.values['shippingMethod']}
									/>
								)}
							</div>

							{/* BOTÓN DE ENVIAR */}
							<Button
								type='submit'
								variant='contained'
								color='primary'
								ref={submitButton}
								disabled={formikProps.isSubmitting}
								className={Styles.submit}>
								{lang.form.submit}
							</Button>
						</Form>
					)
				}}
			</Formik>
		)
	} else return <></>
}

export default FormikForm
