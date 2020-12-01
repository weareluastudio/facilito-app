// REACT
import React, { ChangeEvent, FocusEvent } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormHelperText from '@material-ui/core/FormHelperText'
import FormControl from '@material-ui/core/FormControl'
import RadioGroup from '@material-ui/core/RadioGroup'
import FormGroup from '@material-ui/core/FormGroup'
import FormLabel from '@material-ui/core/FormLabel'

// FORMIK
import { Field, FieldArray, FieldArrayRenderProps, FieldProps } from 'formik'

// PROPIEDADES
interface OptionsComponent extends WriteFormComponent {
	onChange?: (ev: ChangeEvent) => any
	onBlur?: (ev: FocusEvent) => any
	error?: boolean
	value?: string[]
}

const FormMultipleOptions: React.FC<OptionsComponent> = (props: OptionsComponent) => {
	// STRINGS
	const lang = useStrings()
	const id = `${props.name}_${props.id}`

	// CAMBIO EN CHECKBOX
	const onCheckChange = (arrayHelpers: FieldArrayRenderProps, label: string) => () => {
		// INPUT
		const values: string[] = props.value || [label]

		// AGREGAR
		if (props.value) {
			const index = props.value.indexOf(label)

			// AGREGAR O ELIMINAR
			if (index === -1) values.push(label)
			else values.splice(index, 1)
		}

		// GUARDAR
		arrayHelpers.form.setFieldValue(id, values)
	}

	return (
		<>
			<FormControl required={props.required}>
				<h2 className={Styles.optionsLabel}>{props.label || lang.newForm.defValues.multiple}</h2>
				<FormLabel component='legend'>{props.helper}</FormLabel>
				{props.isRadio ? (
					<Field name={id} value={props.value}>
						{({ form }: FieldProps) => (
							<>
								<RadioGroup
									className={Styles.formGroup}
									id={id}
									name={id}
									onChange={form.handleChange}>
									{props.values?.map(
										(label: string, key: number) =>
											props.InputElement && (
												<FormControlLabel
													key={`${props.name}_item_${props.id}_${key}`}
													id={`${props.name}_item_${props.id}_${key}`}
													value={label}
													control={<props.InputElement color='primary' />}
													label={label}
												/>
											)
									)}
								</RadioGroup>
								<FormHelperText error={props.error}>{form.errors[id]}</FormHelperText>
							</>
						)}
					</Field>
				) : (
					<FieldArray
						name={id}
						render={(arrayHelpers: FieldArrayRenderProps) => (
							<>
								<FormGroup className={Styles.formGroup} id={id}>
									{props.values?.map(
										(label: string, key: number) =>
											props.InputElement && (
												<FormControlLabel
													key={`${props.name}_item_${props.id}_${key}`}
													name={id}
													id={id}
													control={
														<props.InputElement
															color='primary'
															checked={props.value ? props.value.indexOf(label) !== -1 : false}
															onChange={onCheckChange(arrayHelpers, label)}
														/>
													}
													label={label}
												/>
											)
									)}
								</FormGroup>
								<FormHelperText error={props.error}>{arrayHelpers.form.errors[id]}</FormHelperText>
							</>
						)}
					/>
				)}
			</FormControl>
		</>
	)
}

export default FormMultipleOptions
