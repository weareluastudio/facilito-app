// REACT
import React from 'react'

// ICONOS
import AlternateEmail from '@material-ui/icons/AlternateEmail'
import Assignment from '@material-ui/icons/Assignment'
import Category from '@material-ui/icons/Category'
import Business from '@material-ui/icons/Business'
import Person from '@material-ui/icons/Person'
import Phone from '@material-ui/icons/Phone'

// INICIALES
export const defBusiness: Business = {
	name: '',
	phone: '',
	url: '',
	id: '',
	// @ts-ignore
	category: '',
}

// ICONOS
export const inputIcons = [<Business />, <AlternateEmail />, <Phone />, <Category />]
export const stepsIcons = [<Person />, <Business />, <Assignment />]
