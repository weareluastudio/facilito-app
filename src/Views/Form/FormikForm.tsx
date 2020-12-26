// REACT
import React from 'react'

// ESTILOS
import Styles from './Form.module.scss'

// ICONS
import ExpandMore from '@material-ui/icons/ExpandMore'
import ChevronRight from '@material-ui/icons/ChevronRight'

// MATERIAL
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer'
import TreeView from '@material-ui/lab/TreeView'
import TreeItem from '@material-ui/lab/TreeItem'
import Button from '@material-ui/core/Button'

// COMPONENTES
import FormComponent from 'FormComponents/ClientVersion/FormComponent'
import MultipleInput from 'FormComponents/ClientVersion/MultipleInput'

// FORMIK
import { Form, Formik, FormikProps } from 'formik'

// HOOKS
import { useStrings } from 'Hooks/Context'

// SCHEMA
import { getInitialValues, getValidation } from './ValidationSchema'
import FormLabel from '@material-ui/core/FormLabel'
import FormControl from '@material-ui/core/FormControl'
import RadioGroup from '@material-ui/core/RadioGroup'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Radio from '@material-ui/core/Radio'

// PROPIEDADES
interface FormikFormProps {
	formData: Form | undefined
	sendFormEvent: (data: any) => any
	openDrawer: boolean
	handleDrawer: (open: boolean) => any
}

const FormikForm = (props: FormikFormProps) => {
	// STRINGS
	const lang = useStrings()

	if (props.formData)
		return (
			<Formik
				initialValues={getInitialValues(
					props.formData?.components,
					props.formData?.includePersonalData
				)}
				validationSchema={getValidation(
					props.formData?.components,
					props.formData?.includePersonalData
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
									key={id}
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

					return (
						<Form className={Styles.form}>
							<div>
								<SwipeableDrawer
									anchor='right'
									open={props.openDrawer}
									onClose={props.handleDrawer(false)}
									onOpen={props.handleDrawer(true)}>
									<div className={Styles.shopDrawer}>
										<strong>{lang.form.cart.title}</strong>
										<p>
											{lang.form.cart.name} {values['personal_name_0']}
										</p>
										<p>{lang.form.cart.desc}</p>
										<div>
											{totalPrice > 0 &&
												Object.keys(values).map((resp: string, key: number) => {
													if (resp.startsWith('product')) {
														return values[resp].map((product: string[], index: number) => (
															<p key={`product_cart_${key}_${index}`}>
																<span>{product[0]}</span>
																<span>Q {product[1]}</span>
															</p>
														))
													} else return null
												})}
										</div>
										<div>
											<FormControl component='fieldset'>
												<FormLabel component='legend'>{lang.form.cart.payTitle}</FormLabel>
												<RadioGroup aria-label='methods' name='methods'>
													{lang.form.cart.pay.map((pMethod: string) => (
														<FormControlLabel control={<Radio />} label={pMethod} />
													))}
												</RadioGroup>
											</FormControl>
										</div>
									</div>
								</SwipeableDrawer>
								{componentsList}
								{totalPrice > 0 && (
									<div className={Styles.jagged}>
										<h2>{lang.form.summary.title}</h2>
										{Object.keys(values).map((resp: string, key: number) => {
											if (resp.startsWith('summary')) {
												// BUSCAR SLIDER
												const slider:
													| BlockComponent
													| undefined = props.formData?.components.find(
													(component: BlockComponent) =>
														resp.includes(`${component.name}_${component.id}`)
												)

												return (
													<TreeView
														key={`summary_${slider?.id}_${key}`}
														defaultCollapseIcon={<ExpandMore />}
														defaultExpandIcon={<ChevronRight />}>
														<TreeItem
															nodeId={`total_${slider?.id}_${key}`}
															label={
																<div className={Styles.summaryLabel}>
																	<strong>{`Total de ${slider?.label}`}</strong>
																	<span>Q{values[resp]}</span>
																</div>
															}>
															{values[`${slider?.name}_${slider?.id}`].map(
																(label: (string | number)[], index: number) => (
																	<TreeItem
																		key={`${slider?.id}_${index}`}
																		nodeId={`${slider?.id}_${index}`}
																		label={
																			<div className={Styles.summaryLabel}>
																				<span>{label[0]}</span>
																				<span>Q{label[1]}</span>
																			</div>
																		}>
																		{values[`extras_${slider?.name}_${slider?.id}`] &&
																			values[`extras_${slider?.name}_${slider?.id}`][index] &&
																			values[`extras_${slider?.name}_${slider?.id}`][index].map(
																				(extra: Extra | undefined, extraInd: number) =>
																					extra && (
																						<TreeItem
																							key={`extra_${slider?.id}_${index}_${extraInd}`}
																							nodeId={`extra_${slider?.id}_${index}_${extraInd}`}
																							label={
																								<div className={Styles.summaryLabel}>
																									<span>{extra.title}</span>
																									<span>Q{extra.price}</span>
																								</div>
																							}
																						/>
																					)
																			)}
																	</TreeItem>
																)
															)}
														</TreeItem>
													</TreeView>
												)
											} else return null
										})}
										<h2 className={Styles.totalPrice}>
											<span>{lang.form.summary.total}</span> <span>Q{totalPrice}</span>
										</h2>
									</div>
								)}
							</div>
							<Button
								type='submit'
								variant='contained'
								color='primary'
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
