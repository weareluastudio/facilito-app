// REACT
import React from 'react'
// MATERIAL
import Checkbox from '@material-ui/core/Checkbox'
import Radio from '@material-ui/core/Radio'

// ICONOS
import ArrowDropDownCircleOutlined from '@material-ui/icons/ArrowDropDownCircleOutlined'
import ConfirmationNumberOutlined from '@material-ui/icons/ConfirmationNumberOutlined'
import RadioButtonCheckedOutlined from '@material-ui/icons/RadioButtonCheckedOutlined'
import PersonOutlineOutlinedIcon from '@material-ui/icons/PersonOutlineOutlined'
import ShoppingCartOutlined from '@material-ui/icons/ShoppingCartOutlined'
import ShortTextOutlined from '@material-ui/icons/ShortTextOutlined'
import CheckBoxOutlined from '@material-ui/icons/CheckBoxOutlined'
import SlideshowRounded from '@material-ui/icons/SlideshowRounded'
import SubjectOutlined from '@material-ui/icons/SubjectOutlined'
import EventOutlined from '@material-ui/icons/EventOutlined'
import ImageOutlined from '@material-ui/icons/ImageOutlined'
import RoomOutlined from '@material-ui/icons/RoomOutlined'
import TextFields from '@material-ui/icons/TextFields'
import Link from '@material-ui/icons/Link'

// COMPONENTES
import FormMultipleOptions from 'FormComponents/EditorVersion/MultipleOption'
import ProductSlider from 'FormComponents/EditorVersion/ProductSlider'
import MultipleInput from 'FormComponents/EditorVersion/MultipleInput'
import Geolocation from 'FormComponents/EditorVersion/Geolocation'
import SectionText from 'FormComponents/EditorVersion/SectionText'
import DatePicker from 'FormComponents/EditorVersion/DatePicker'
import TextInput from 'FormComponents/EditorVersion/TextInput'
import FormMedia from 'FormComponents/EditorVersion/Media'
import Coupon from 'FormComponents/EditorVersion/Coupon'

// OBTENER COMPONENTE
export const getComponentIcon = (name: string) => {
	switch (name) {
		case 'short':
			return <ShortTextOutlined />
		case 'long':
			return <SubjectOutlined />
		case 'radios':
			return <RadioButtonCheckedOutlined />
		case 'checkboxes':
			return <CheckBoxOutlined />
		case 'select':
			return <ArrowDropDownCircleOutlined />
		case 'date':
			return <EventOutlined />
		case 'link':
			return <Link />
		case 'title':
			return <TextFields />
		case 'image':
			return <ImageOutlined />
		case 'video':
			return <SlideshowRounded />
		case 'products':
			return <ShoppingCartOutlined />
		case 'geo':
			return <RoomOutlined />
		case 'coupons':
			return <ConfirmationNumberOutlined />
		case 'multiple':
			return <PersonOutlineOutlinedIcon />
		default:
			return <ShortTextOutlined />
	}
}

// OBTENER COMPONENTE
export const getComponent = (name: string) => {
	switch (name) {
		case 'short':
			return <TextInput />
		case 'long':
			return <TextInput isLong />
		case 'radios':
			return <FormMultipleOptions InputElement={Radio} />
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
		case 'products':
			return <ProductSlider />
		case 'coupons':
			return <Coupon />
		case 'multiple':
			return <MultipleInput />
		default:
			return <TextInput />
	}
}
