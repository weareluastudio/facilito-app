// REACT
import React, { ChangeEvent, FocusEvent } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// FORMIK
import { FormikErrors, FormikTouched } from 'formik'

// COMPONENTES
import PhoneField from 'Components/PhoneInput/PhoneInput'
import TextInput from './TextInput'

// HOOKS
import { useStrings } from 'Hooks/Context'

// HELPERS
import { getPersonalStrings } from 'Views/Form/Helpers/ValidationSchema'
import FormContext from 'Views/Form/Helpers/Context'

interface MultipleInputProps {
	onChange?: (ev: ChangeEvent) => unknown
	personalOptions: FormPersonalData
	onBlur?: (ev: FocusEvent) => unknown
	touches: FormikTouched<any>
	errors: FormikErrors<any>
	values: any
}

const MultipleInput = (props: MultipleInputProps) => {
	// STRINGS
	const lang = useStrings()

	// INPUTS
	const personalOptions: [boolean[], string[]] = getPersonalStrings(props.personalOptions)

	// ENVIAR PHONE
	const onChangePhone = (value: string) =>
		props.onChange &&
		props.onChange({
			target: {
				// @ts-ignore
				value,
				name: 'personal_phone_0',
			},
		})

	return (
		<>
			<div className={Styles.container}>
				<div className={Styles.content}>
					<FormContext.Provider
						value={{
							// @ts-ignore
							helper:
								props.errors['personal_name_0'] && props.touches['personal_name_0']
									? props.errors['personal_name_0']
									: lang.newForm.personalOptions.nameHelper,
							value: props.values['personal_name_0'] || '',
							error:
								props.errors['personal_name_0'] && props.touches['personal_name_0'] ? true : false,
							label: lang.newForm.personalOptions.name,
							onChange: props.onChange,
							onBlur: props.onBlur,
							name: 'personal_name',
							id: 0,
							text: '',
							background: '',
							color: '',
							required: true,
						}}>
						<TextInput />
					</FormContext.Provider>
				</div>
			</div>
			{personalOptions[0].map((option: boolean, key: number) => {
				const name: string = personalOptions[1][key]

				if (name === 'personal_phone_0' && option)
					return (
						<div
							className={Styles.container}
							style={{ marginTop: '0px', display: option ? 'block' : 'none' }}
							key={name}>
							<div className={Styles.content}>
								<PhoneField
									helperText={
										props.errors[name] && props.touches[name]
											? props.errors[name]
											: lang.newForm.personalOptions.helpers[key]
									}
									value={props.values[name] || ''}
									error={props.errors[name] && props.touches[name] ? true : false}
									label={lang.newForm.personalOptions.fields[key]}
									onChange={onChangePhone}
									onBlur={props.onBlur}
									name={name.slice(0, -2)}
									required={option}
								/>
							</div>
						</div>
					)
				else if (option)
					return (
						<div
							className={Styles.container}
							style={{ marginTop: '0px', display: option ? 'block' : 'none' }}
							key={name}>
							<div className={Styles.content}>
								<FormContext.Provider
									value={{
										// @ts-ignore
										helper:
											props.errors[name] && props.touches[name]
												? props.errors[name]
												: lang.newForm.personalOptions.helpers[key],
										value: props.values[name] || '',
										error: props.errors[name] && props.touches[name] ? true : false,
										label: lang.newForm.personalOptions.fields[key],
										onChange: props.onChange,
										onBlur: props.onBlur,
										type: key === 0 ? 'number' : key === 1 ? 'email' : 'text',
										name: name.slice(0, -2),
										id: 0,
										text: '',
										background: '',
										color: '',
										required: option,
									}}>
									<TextInput />
								</FormContext.Provider>
							</div>
						</div>
					)
				else return null
			})}
		</>
	)
}

export default MultipleInput
