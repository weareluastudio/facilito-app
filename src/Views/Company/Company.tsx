// REACT
import React, { FormEvent, MouseEvent, useCallback, useState } from 'react'

// ESTILOS
import Styles from './Company.module.scss'

// COMPONENTES
import BusinessSearch from 'Components/BusinessSearch/BusinessSearch'
import PhoneField from 'Components/PhoneInput/PhoneInput'
import CustomStepper from 'Components/Stepper/Stepper'
import Select from 'Components/Inputs/Select'
import Input from 'Components/Inputs/Text'

// MATERIAL
import Button from '@material-ui/core/Button'

// HOOKS
import { useStrings, useUser } from 'Hooks/Context'

// ICONOS
import AlternateEmail from '@material-ui/icons/AlternateEmail'
import ArrowForward from '@material-ui/icons/ArrowForward'
import Assignment from '@material-ui/icons/Assignment'
import Category from '@material-ui/icons/Category'
import Business from '@material-ui/icons/Business'
import Person from '@material-ui/icons/Person'
import Phone from '@material-ui/icons/Phone'

// UTILS
import { sendAdmissionRequest, sendAdmissionRequestCompany } from 'Utils/Business'
import { stringToUrl } from 'Utils/Tools'

// INICIALES
const defBusiness: Business = {
	name: '',
	phone: '',
	url: '',
	id: '',
	// @ts-ignore
	category: '',
}

// ICONOS
const inputIcons = [<Business />, <AlternateEmail />, <Phone />, <Category />]
const stepsIcons = [<Person />, <Business />, <Assignment />]

// GLOBALES
const w: number = window.innerWidth

const CompanyView = () => {
	// LENGUAJE Y AUTH
	const lang = useStrings()
	const user = useUser()

	// ESTADO
	const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null)
	const [businessData, setBusinessData] = useState<Business>({ ...defBusiness })
	const [isNewCompany, setCompanyForm] = useState<boolean>(true)
	const [phone, setPhone] = useState<string>('')

	// GUARDAR DATOS
	const saveOnBusinessData = (data: InputData) => {
		setBusinessData((prevData: Business) => ({
			...prevData,
			[data.name]:
				data.name === 'url'
					? stringToUrl(data.value.toString()).toLowerCase()
					: data.value.toString(),
		}))
	}

	// GUARDAR TELÉFONO
	const savePhoneOnBusinessData = (phone: string) => {
		setPhone(phone)
		setBusinessData((prevData: Business) => ({
			...prevData,
			phone,
		}))
	}

	// ENVIAR FORMULARIO
	const preventReload = (ev: FormEvent) => ev.preventDefault()
	const saveFormData = useCallback(
		(event: MouseEvent) => {
			event.preventDefault()

			// ENVIAR SI ES NUEVA
			if (isNewCompany) {
				// ALERTA DE INICIO
				window.Alert({ ...lang.business.wait, type: 'window' })

				// NUEVA EMPRESA
				if (isNewCompany && user) {
					businessData.id = businessData.url
					sendAdmissionRequestCompany(user.name, businessData).then(() =>
						window.Alert({ ...lang.business.newBrand.onSend, type: 'window' })
					)
				}
			} else {
				// ALERTA DE INICIO
				window.Alert({ ...lang.business.waitYet, type: 'window' })

				// ENVIAR
				if (user?.name && selectedBusiness)
					sendAdmissionRequest(user?.name, selectedBusiness).then(() =>
						window.Alert({ ...lang.business.yetBrand.onSend, type: 'window', fixed: true })
					)
			}
		},
		[
			isNewCompany,
			lang.business.waitYet,
			selectedBusiness,
			user,
			businessData,
			lang.business.wait,
			lang.business.yetBrand.onSend,
			lang.business.newBrand.onSend,
		]
	)

	// CAMBIAR DE FORMULARIO
	const toggleForm = () => setCompanyForm(!isNewCompany)
	const changeForm = (slide: boolean) => () => {
		if (w > 850) setCompanyForm(slide)
	}

	// HABILITAR BOTÓN DE CONTINUAR
	const validateContinue = () => {
		if (isNewCompany) {
			if (
				businessData.name.length > 0 &&
				businessData.url.length > 0 &&
				businessData.category.length > 0 &&
				businessData.phone.length > 0
			)
				return false
			else return true
		} else {
			if (selectedBusiness) return false
			else return true
		}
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
			<div
				className={Styles.content}
				style={{ transform: w <= 850 ? `translateX(-${isNewCompany ? '0%' : '50%'})` : 'none' }}>
				<div
					className={Styles.newBrand}
					style={{
						opacity: isNewCompany ? '1' : '0.4',
					}}
					onClick={changeForm(true)}>
					<h1>{lang.business.newBrand.title}</h1>
					<p>{lang.business.newBrand.info}</p>
					<form onSubmit={preventReload}>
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
						<PhoneField
							onChange={savePhoneOnBusinessData}
							value={phone}
							name='phone'
							id='phone'
							placeholder={lang.business.newBrand.phoneInput}
							className={Styles.phoneField}
						/>
						<Select
							icon={inputIcons[3]}
							required
							onWrite={saveOnBusinessData}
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
				<div
					className={Styles.newBrand}
					onClick={changeForm(false)}
					style={{
						opacity: !isNewCompany ? '1' : '0.4',
					}}>
					<h1>{lang.business.yetBrand.title}</h1>
					<p>{lang.business.yetBrand.info}</p>

					{/* BUSCADOR POR EMPRESAS */}
					<BusinessSearch onSelect={setSelectedBusiness} onClear={setSelectedBusiness} />

					{/* MENSAJE DE CORREO */}
					{!isNewCompany && selectedBusiness && lang.business.yetBrand.emailMsg && (
						<p className={Styles.emailMsg}>
							{lang.business.yetBrand.emailMsg[0]} <strong>{lang.business.next}</strong>{' '}
							{lang.business.yetBrand.emailMsg[1]} <strong>{selectedBusiness?.name}</strong>{' '}
							{lang.business.yetBrand.emailMsg[2]}
						</p>
					)}
				</div>
			</div>
			{w <= 850 && (
				<Button onClick={toggleForm} className={Styles.altBtn}>
					{isNewCompany ? lang.business.yetBrand.altBtn : lang.business.newBrand.altBtn}
				</Button>
			)}
			<Button className={Styles.continue} disabled={validateContinue()} onClick={saveFormData}>
				{lang.business.next}
				<ArrowForward />
			</Button>
		</div>
	)
}

export default CompanyView
