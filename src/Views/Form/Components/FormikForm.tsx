// REACT
import React, { RefObject, useRef } from 'react'

// ESTILOS
import Styles from '../Form.module.scss'

// ICONS
import ShoppingCart from '@material-ui/icons/ShoppingCart'

// MATERIAL
import IconButton from '@material-ui/core/IconButton'
import Button from '@material-ui/core/Button'
import Badge from '@material-ui/core/Badge'

// COMPONENTES
import ProductSidebar from 'Components/ProductSidebar/ProductSidebar'
import FormSummary from 'Components/FormSummary/FormSummary'
import FormComponentsList from './FormComponentsList'
import FormSearch from './FormSearch'

// FORMIK
import { Form, Formik, FormikProps } from 'formik'

// HOOKS
import useTheme from '@material-ui/core/styles/useTheme'
import { useBadge, useStrings } from 'Hooks/Context'

// HELPERS
import { getInitialValues, getValidation } from '../Helpers/ValidationSchema'
import { getProductsCounter, getTotalPrice } from '../Helpers/Tools'
import { verifyMinimum } from '../Helpers/Send'

// PROPIEDADES
interface FormikFormProps {
	handleDrawer: (open: boolean) => (ev: React.MouseEvent) => unknown
	sendFormEvent: (data: unknown, reset: () => unknown) => void
	companyPermissions?: BusinessPermissions
	formData: Form | undefined
	couponProducts: string[]
	openDrawer: boolean
	products: Product[]
}

const FormikForm = (props: FormikFormProps) => {
	// STRINGS
	const lang = useStrings()

	// BADGE
	const badge = useBadge()

	// TEMA
	const theme = useTheme()

	// REFERENCIA DE BOTÓN DE ENVIAR
	const submitButton: RefObject<HTMLButtonElement> = useRef(null)

	// REFERENCIA DEL FORMULARIO
	const formRef: React.MutableRefObject<FormikProps<any> | null> = useRef(null)

	// BOTÓN DE SUBMIT 2
	const clickOnSubmit = () => submitButton.current && submitButton.current.click()

	// RESET DE BOTÓN
	const resetForm = () => formRef.current?.setSubmitting(false)

	// ALERTA DE PRODUCTOS
	const handleProductsErrors = (data: any) => {
		// CONTIENE PRODUCTOS
		const haveProducts: boolean =
			props.formData?.components.some((component: BlockComponent) =>
				component.name.startsWith('product')
			) || false

		if (
			verifyMinimum(getTotalPrice(data), lang, badge, haveProducts, props.formData?.checkout, data)
		)
			props.sendFormEvent(data, resetForm)
		else resetForm()
	}

	// ALERTA DE OBLIGATORIOS
	const handleRequired = (isValid: boolean, isDirty: any) => () => {
		if (isDirty) {
			if (!isValid) window.Alert({ ...lang.form.submitRequired, type: 'error' })
		} else window.Alert({ ...lang.form.submitRequired, type: 'error' })
	}

	if (props.formData) {
		// VALORES INICIALES
		const initial = getInitialValues(
			props.formData?.components,
			props.formData?.includePersonalData,
			props.formData.checkout
		)

		// SCHEMA DE VALIDACIÓN
		const validation = getValidation(
			props.formData?.components,
			props.formData?.includePersonalData,
			props.formData?.checkout,
			lang
		)

		// CONTIENE PRODUCTOS
		const haveProducts: boolean = props.formData.components.some((component: BlockComponent) =>
			component.name.startsWith('product')
		)

		return (
			<>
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
										totalPrice={formikProps.values['total']}
										formData={props.formData}
										values={formikProps.values}
										companyPermissions={props.companyPermissions}
									/>

									{/* BUSCADOR */}
									{haveProducts && props.formData?.checkout?.showSearch && (
										<FormSearch
											className={Styles.search}
											products={props.products}
											formValues={formikProps.values}
											value={formikProps.values['products_0']}
											components={props.formData?.components || []}
											setFieldValue={formikProps.setFieldValue}
											showCaseMode={props.formData.checkout.showcaseMode || false}
										/>
									)}

									{/* COMPONENTES */}
									<FormComponentsList
										{...formikProps}
										formData={props.formData}
										productsList={props.products}
										couponProducts={props.couponProducts}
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
											companyPermissions={props.companyPermissions}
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
									onClick={handleRequired(formikProps.isValid, formikProps.dirty)}
									ref={submitButton}
									disabled={formikProps.isSubmitting}
									className={Styles.submit}>
									{lang.form.submit}
								</Button>
							</Form>
						)
					}}
				</Formik>
			</>
		)
	} else return <></>
}

export default FormikForm
