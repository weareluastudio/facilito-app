// REACT
import React from 'react'

// MATERIAL
import Checkbox from '@material-ui/core/Checkbox'
import Radio from '@material-ui/core/Radio'

// COMPONENTS
import FormMultipleOptions from 'FormComponents/ClientVersion/MultipleOption'
import ProductSlider from 'FormComponents/ClientVersion//ProductSlider'
import Geolocation from 'FormComponents/ClientVersion//Geolocation'
import SectionText from 'FormComponents/ClientVersion//SectionText'
import DatePicker from 'FormComponents/ClientVersion/DatePicker'
import TextInput from 'FormComponents/ClientVersion//TextInput'
import FormMedia from 'FormComponents/ClientVersion//Media'
import Coupon from 'FormComponents/ClientVersion//Coupon'

// OBTENER COMPONENTE
export const getComponent = (
	name: string,
	productsList: Product[],
	allowProductDropdown: boolean,
	showcaseMode: boolean
) => {
	switch (name) {
		case 'short':
			return <TextInput />
		case 'long':
			return <TextInput isLong />
		case 'radios':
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
			return (
				<ProductSlider
					showcaseMode={showcaseMode}
					productsList={productsList}
					allowProductDropdown={allowProductDropdown}
				/>
			)
		default:
			return <TextInput />
	}
}
