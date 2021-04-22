// REACT
import React from 'react'

// COMPONENTES
import FormComponent from 'FormComponents/ClientVersion/FormComponent'
import MultipleInput from 'FormComponents/ClientVersion/MultipleInput'

// FORMIK
import { FormikProps } from 'formik/dist/types'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'

// PROPS
interface FormComponentsLisProps extends FormikProps<any> {
	formData?: Form
	productsList: Product[]
	couponProducts: string[]
}

const FormComponentsList = (props: FormComponentsLisProps) => {
	if (props.formData)
		return (
			<>
				{props.formData?.components.map((cProps: BlockComponent) => {
					const id = `${cProps.name}_${cProps.id}`
					if (cProps.name !== 'multiple')
						return (
							<FormContext.Provider
								key={id}
								value={{
									...cProps,
									// @ts-ignore
									helper: props.errors[id] && props.touched[id] ? props.errors[id] : cProps.helper,
									error: props.errors[id] && props.touched[id] ? true : false,
									setFieldValue: props.setFieldValue,
									onChange: props.handleChange,
									onBlur: props.handleBlur,
									value: props.values[id],
									formValues: props.values,
									productsList: props.productsList,
									allowProductDropdown: props.formData?.checkout?.allowSelectCategory || false,
									showcaseMode: props.formData?.checkout?.showcaseMode || false,
									couponProducts: props.couponProducts,
								}}>
								<FormComponent />
							</FormContext.Provider>
						)
					else if (props.formData)
						return (
							<MultipleInput
								personalOptions={props.formData?.includePersonalData}
								errors={props.errors}
								values={props.values}
								touches={props.touched}
								onChange={props.handleChange}
								onBlur={props.handleBlur}
								key={id}
							/>
						)
					else return <></>
				})}
			</>
		)
	else return <></>
}

export default FormComponentsList
