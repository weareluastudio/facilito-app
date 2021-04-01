// REACT
import React, { useContext } from 'react'

// ESTILOS
import Styles from './FormComponentClient.module.scss'

// MATERIAL
import FormHelperText from '@material-ui/core/FormHelperText'
import FormControl from '@material-ui/core/FormControl'
import MenuItem from '@material-ui/core/MenuItem'
import Select from '@material-ui/core/Select'

// ICONOS
import InfoOutlined from '@material-ui/icons/InfoOutlined'

// HOOKS
import { useStrings } from 'Hooks/Context'

// CONTEXTO
import FormContext from 'Views/Form/Helpers/Context'

const Coupon: React.FC = () => {
	// FORM PROPS
	const props = useContext(FormContext)

	// ID
	const id = `${props.name}_${props.id}`

	// STRINGS
	const lang = useStrings()

	if (props.switch_1 && props.coupons?.length)
		return (
			<FormControl variant='outlined'>
				{props.label && (
					<h3 className={Styles.optionsLabel} id={`${props.name}-${props.id}-select-label`}>
						{props.label}
					</h3>
				)}
				<Select
					name={id}
					id={id}
					error={props.error}
					value={props.value}
					onChange={props.onChange}
					className={Styles.selectBox}>
					{props.coupons?.map((option: Coupon, key: number) => (
						<MenuItem key={`${id}_option_${key}`} value={option.id.toUpperCase()}>
							{option.id.toUpperCase()} -{' '}
							{option.type === 'discount' && `${option.percent}% ${lang.components.coupon.preview}`}
							{option.type === 'promo' &&
								`${option.factors ? option.factors[0] : 0}x${
									option.factors ? option.factors[1] : 0
								} ${lang.components.coupon.percent}`}
						</MenuItem>
					))}
				</Select>
				<FormHelperText error={props.error} className={Styles.helperOrError}>
					{props.error && <InfoOutlined />} {props.helper}
				</FormHelperText>
			</FormControl>
		)
	else return <></>
}

export default Coupon
