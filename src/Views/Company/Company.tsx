// REACT
import React, { FormEvent, MouseEvent, MutableRefObject, useRef } from 'react'

// ESTILOS
import Styles from './Company.module.scss'

// COMPONENTES
import CustomStepper from 'Components/Stepper/Stepper'
import Select from 'Components/Inputs/Select'
import Input from 'Components/Inputs/Text'

// HOOKS
import { useStrings } from 'Hooks/Context'

import Description from '@material-ui/icons/Description'
import Assignment from '@material-ui/icons/Assignment'
import Category from '@material-ui/icons/Category'
import Business from '@material-ui/icons/Business'
import Search from '@material-ui/icons/Search'
import Phone from '@material-ui/icons/Phone'
import Person from '@material-ui/icons/Person'

// INICIALES
const defBusiness: Business = {
	name: '',
	description: '',
	phone: '',
	category: 'Tecnología',
}

// ICONOS
const inputIcons = [<Business />, <Description />, <Phone />, <Category />]
const stepsIcons = [<Person />, <Business />, <Assignment />]

const CompanyView = () => {
	// LENGUAJE
	const lang = useStrings()

	// REFERENCIAS
	const businessData: MutableRefObject<Business> = useRef<Business>({ ...defBusiness })

	// GUARDAR DATOS
	const saveOnBusinessData = (data: InputData) =>
		(businessData.current[data.name] = data.value.toString())

	// ENVIAR FORMULARIO
	const saveFormData = (event: MouseEvent | FormEvent) => {
		event.preventDefault()
		console.log(businessData)
	}

	return (
		<div className={Styles.container}>
			<CustomStepper
				icons={stepsIcons}
				className={Styles.stepper}
				defStep={1}
				static
				steps={lang.business.steps}
			/>
			<div className={Styles.content}>
				<div className={Styles.newBrand}>
					<h1>{lang.business.newBrand.title}</h1>
					<p>{lang.business.newBrand.info}</p>
					<form onSubmit={saveFormData}>
						{lang.business.newBrand.inputs.map((input: FormInput, key: number) => (
							<Input
								required
								key={key}
								icon={inputIcons[key]}
								onWrite={saveOnBusinessData}
								type={input.type}
								id={input.field}
								placeholder={input.label}
							/>
						))}
						<Select
							icon={inputIcons[3]}
							required
							defaultValue={
								lang.business.newBrand.category.data
									? lang.business.newBrand.category.data[0]
									: undefined
							}
							data={lang.business.newBrand.category.data || ['']}
							id={lang.business.newBrand.category.field}
							disableFirst
						/>
					</form>
				</div>
				<div className={Styles.newBrand}>
					<h1>{lang.business.yetBrand.title}</h1>
					<p>{lang.business.yetBrand.info}</p>
					{lang.business.yetBrand.inputs.map((input: FormInput, key: number) => (
						<Input
							required
							key={key}
							icon={<Search />}
							onWrite={saveOnBusinessData}
							type={input.type}
							id={input.field}
							placeholder={input.label}
						/>
					))}
				</div>
			</div>
		</div>
	)
}

export default CompanyView
