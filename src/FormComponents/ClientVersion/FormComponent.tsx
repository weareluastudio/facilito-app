// REACT
import React, { ChangeEvent, FocusEvent, memo } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import Checkbox from '@material-ui/core/Checkbox'
import Radio from '@material-ui/core/Radio'

// COMPONENTS
import FormMultipleOptions from './MultipleOption'
import ProductSlider from './ProductSlider'
import Geolocation from './Geolocation'
import SectionText from './SectionText'
import DatePicker from './DatePicker'
import TextInput from './TextInput'
import FormMedia from './Media'
import Coupon from './Coupon'

// INTERFAZ
interface FormWriteComponentProps extends WriteFormComponent {
	setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void
	onChange?: (ev: ChangeEvent) => unknown
	onDate?: (ev: Date | null) => unknown
	onBlur?: (ev: FocusEvent) => unknown
	formValues?: any
	badge?: string
	productsList: Product[]
}

const FormComponent: React.FC<FormWriteComponentProps> = (props: FormWriteComponentProps) => {
	if (props.name === 'coupons' && !props.switch_1) return <></>
	else
		return (
			<div className={Styles.container}>
				<div className={Styles.content}>
					{props.name === 'short' ? (
						<TextInput {...props} />
					) : props.name === 'long' ? (
						<TextInput {...props} isLong />
					) : props.name === 'radios' ? (
						<FormMultipleOptions {...props} InputElement={Radio} isRadio />
					) : props.name === 'checkboxes' ? (
						<FormMultipleOptions {...props} InputElement={Checkbox} />
					) : props.name === 'select' ? (
						<FormMultipleOptions {...props} />
					) : props.name === 'link' ? (
						<SectionText {...props} isAnchor />
					) : props.name === 'date' ? (
						<DatePicker {...props} />
					) : props.name === 'title' ? (
						<SectionText {...props} />
					) : props.name === 'image' ? (
						<FormMedia {...props} />
					) : props.name === 'video' ? (
						<FormMedia {...props} isVideo />
					) : props.name === 'geo' ? (
						<Geolocation {...props} />
					) : props.name === 'coupons' ? (
						<Coupon {...props} />
					) : props.name === 'products' ? (
						<ProductSlider
							{...props}
							badge={props.badge || 'Q'}
							productsList={props.productsList}
						/>
					) : props.name !== 'coupons' ? (
						<TextInput {...props} />
					) : null}
				</div>
			</div>
		)
}

export default memo(FormComponent)
