/* eslint-disable @typescript-eslint/ban-ts-comment */
// REACT
import React from 'react'

// MATERIAL
import Checkbox from '@mui/material/Checkbox'
import Radio from '@mui/material/Radio'

// COMPONENTS
import FormMultipleOptions from '../../../multipleOptions'
import ProductSlider from '../../../productSlider'
import SectionText from '../../../sectionText'
import DatePicker from '../../../datepicker'
import TextInput from '../../../textInput'
import Geolocation from '../../../geo'
import FormMedia from '../../../media'
import Coupon from '../../../coupon'

// OBTENER COMPONENTE
interface ComponentSwitcherProps {
	name: string
}
const ComponentSwitcher: React.FC<ComponentSwitcherProps> = ({ name }) => {
	switch (name) {
		case 'short':
			return <TextInput />
		case 'long':
			return <TextInput isLong />
		case 'radios':
			// @ts-ignore
			return <FormMultipleOptions InputElement={Radio} isRadio />
		case 'checkboxes':
			return <FormMultipleOptions InputElement={Checkbox} />
		case 'select':
			return <FormMultipleOptions />
		case 'link':
			return <SectionText isAnchor />
		case 'date':
			return <DatePicker />
		case 'title':
			return <SectionText />
		case 'image':
			return <FormMedia />
		case 'video':
			return <FormMedia isVideo />
		case 'geo':
			return <Geolocation />
		case 'coupons':
			return <Coupon />
		case 'products':
			return <ProductSlider />
		default:
			return <TextInput />
	}
}

export default ComponentSwitcher
