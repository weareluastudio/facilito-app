// REACT
import React, { ChangeEvent, FocusEvent } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'

// HOOKS
import { useStrings } from 'Hooks/Context'

// MATERIAL
import FormControlLabel from '@material-ui/core/FormControlLabel'
import FormHelperText from '@material-ui/core/FormHelperText'
import FormControl from '@material-ui/core/FormControl'
import RadioGroup from '@material-ui/core/RadioGroup'
import FormGroup from '@material-ui/core/FormGroup'
import FormLabel from '@material-ui/core/FormLabel'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'

// FORMIK
import { Field, FieldArray, FieldArrayRenderProps, FieldProps } from 'formik'

// PROPIEDADES
interface OptionsComponent extends WriteFormComponent {
	onChange?: (ev: ChangeEvent<any>) => any
	onBlur?: (ev: FocusEvent) => any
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
		arrayHelpers.form.setFieldValue(id, values.length === 0 ? undefined : values)
	}

	return (
		<>
			<FormControl variant={!props.InputElement ? 'outlined' : undefined}>
				<h2 className={Styles.optionsLabel}>{props.label || lang.newForm.defValues.multiple}</h2>
				{props.InputElement && <FormLabel>{props.constHelper}</FormLabel>}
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
								<FormHelperText error={props.error} className={Styles.helperOrError}>
									{props.error && <InfoOutlined />} {form.errors[id]}
								</FormHelperText>
							</>
						)}
					</Field>
				) : props.InputElement ? (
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
								<FormHelperText error={props.error} className={Styles.helperOrError}>
									{props.error && <InfoOutlined />} {arrayHelpers.form.errors[id]}
								</FormHelperText>
							</>
						)}
					/>
				) : (
					<>
						<Select
							name={id}
							id={id}
							error={props.error}
							value={props.value}
							onChange={props.onChange}
							className={Styles.selectBox}>
							{props.values?.map((option: string, key: number) => (
								<MenuItem key={`${id}_option_${key}`} value={option}>
									{option}
								</MenuItem>
							))}
						</Select>
						<FormHelperText error={props.error} className={Styles.helperOrError}>
							{props.error && <InfoOutlined />} {props.helper}
						</FormHelperText>
					</>
				)}
			</FormControl>
		</>
	)
}

export default FormMultipleOptions
