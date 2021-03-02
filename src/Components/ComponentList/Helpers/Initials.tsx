// REACT
import { En } from 'Env/Strings'
import React from 'react'

// ICONOS
import ConfirmationNumberOutlined from '@material-ui/icons/ConfirmationNumberOutlined'
import ShoppingCartOutlined from '@material-ui/icons/ShoppingCartOutlined'
import ArrowDropDownCircle from '@material-ui/icons/ArrowDropDownCircle'
import RadioButtonChecked from '@material-ui/icons/RadioButtonChecked'
import AddCircleOutline from '@material-ui/icons/AddCircleOutline'
import SlideshowRounded from '@material-ui/icons/SlideshowRounded'
import ImageOutlined from '@material-ui/icons/ImageOutlined'
import RoomOutlined from '@material-ui/icons/RoomOutlined'
import TextFields from '@material-ui/icons/TextFields'
import ShortText from '@material-ui/icons/ShortText'
import CheckBox from '@material-ui/icons/CheckBox'
import Subject from '@material-ui/icons/Subject'
import Event from '@material-ui/icons/Event'
import Link from '@material-ui/icons/Link'

// GLOBALS
import { formComponentsList } from 'Env/FormInitials'

// LISTA DE COMPONENTES
export const componentsExtended: FormComponentItemProps[] = [
	{
		icon: <Link />,
		text: '',
	},
	{
		icon: <TextFields />,
		text: '',
	},
	{
		icon: <ImageOutlined />,
		text: '',
	},
	{
		icon: <SlideshowRounded />,
		text: '',
	},
	{
		icon: <ShoppingCartOutlined />,
		text: '',
	},
	{
		icon: <RoomOutlined />,
		text: '',
	},
	{
		icon: <ConfirmationNumberOutlined />,
		text: '',
	},
]

// OBTENER TOOLTIPS
export const getTooltips = (lang: En) => {
	// TOOLTIPS
	const tooltips = [
		lang.components.tooltips.new,
		lang.components.tooltips.link,
		lang.components.tooltips.title,
		lang.components.tooltips.image,
		lang.components.tooltips.video,
		lang.components.tooltips.products,
		lang.components.tooltips.geo,
		lang.components.tooltips.coupon,
	]
	return tooltips
}

// OBTENER COMPONENTES
export const getComponentsItems = (lang: En) => {
	let componentsItems: FormComponentItemProps[] = [
		{
			icon: <ShortText />,
			text: lang.components.labels[0],
		},
		{
			icon: <Subject />,
			text: lang.components.labels[1],
		},
		{
			icon: <RadioButtonChecked />,
			text: lang.components.labels[2],
		},
		{
			icon: <CheckBox />,
			text: lang.components.labels[3],
		},
		{
			icon: <ArrowDropDownCircle />,
			text: lang.components.labels[4],
		},
		{
			icon: <Event />,
			text: lang.components.labels[5],
		},
	]
	const width: number = window.innerWidth
	componentsItems = width >= 850 ? componentsItems : [...componentsItems, ...componentsExtended]
	return componentsItems
}

// ANCHO DE PANTALLA
export const width: number = window.innerWidth

// COMPONENTES ÚNICOS (ICONOS)
export const selfComponentsIcons: JSX.Element[] = [
	<AddCircleOutline />,
	<Link />,
	<TextFields />,
	<ImageOutlined />,
	<SlideshowRounded />,
	<ShoppingCartOutlined />,
	<RoomOutlined />,
	<ConfirmationNumberOutlined />,
]

// COMPONENTES ÚNICOS
export const selfComponents: FormContainerProps[] = [
	formComponentsList[0],
	formComponentsList[6],
	formComponentsList[7],
	formComponentsList[8],
	formComponentsList[9],
	formComponentsList[10],
	formComponentsList[11],
	formComponentsList[12],
]
