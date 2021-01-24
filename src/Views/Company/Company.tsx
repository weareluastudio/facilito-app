// REACT
import React, { FormEvent, useCallback, useState } from 'react'

// ESTILOS
import Styles from './Company.module.scss'

// COMPONENTES
import SelectBusinessForm from './Components/SelectBusinessForm'
import { defBusiness, stepsIcons } from './Components/Shared'
import NewCompanyForm from './Components/NewCompanyForm'
import CustomStepper from 'Components/Stepper/Stepper'

// MATERIAL
import Button from '@material-ui/core/Button'

// HOOKS
import { useStrings, useUser } from 'Hooks/Context'

// ICONOS
import ArrowForward from '@material-ui/icons/ArrowForward'

// UTILS
import { saveOnBusinessData, savePhoneOnBusinessData } from './Helpers/Save'
import { saveFormData } from './Helpers/Send'
import { validateContinue } from './Helpers/Tools'

// GLOBALES
const w: number = window.innerWidth

const CompanyView = () => {
	// LENGUAJE
	const lang = useStrings()

	// USER
	const user = useUser()

	// EMPRESA SELECCIONADA
	const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null)

	// DATOS DE EMPRESA
	const [businessData, setBusinessData] = useState<Business>({ ...defBusiness })

	// CREAR/UNIRSE A EMPRESA
	const [isNewCompany, setCompanyForm] = useState<boolean>(true)

	// NUMERO DE TELÉFONO
	const [phone, setPhone] = useState<string>('')

	// GUARDAR DATOS
	const saveOnBusinessDataEv = (data: InputData) => saveOnBusinessData(setBusinessData, data)

	// GUARDAR TELÉFONO
	const savePhoneOnBusinessDataEv = (phone: string) =>
		savePhoneOnBusinessData(setPhone, setBusinessData, phone)

	// EVITAR RECARGAR
	const preventReload = (ev: FormEvent) => ev.preventDefault()

	// ENVIAR FORMULARIO
	const saveFormDataEv = useCallback(
		saveFormData(isNewCompany, businessData, lang, user, selectedBusiness),
		[isNewCompany, businessData, lang, user, selectedBusiness]
	)

	// FORMULARIO DE CREAR/UNIRSE
	const toggleForm = () => setCompanyForm(!isNewCompany)

	// CAMBIAR DE FORMULARIO
	const changeForm = (slide: boolean) => () => w > 850 && setCompanyForm(slide)

	// HABILITAR BOTÓN DE CONTINUAR
	const validateContinueEv = () => validateContinue(isNewCompany, businessData, selectedBusiness)

	return (
		<div className={Styles.container}>
			{/* STEPPER GENERAL */}
			<CustomStepper
				icons={stepsIcons}
				className={Styles.stepper}
				defStep={1}
				static
				steps={lang.business.steps}
			/>

			{/* FORMULARIOS */}
			<div
				className={Styles.content}
				style={{ transform: w <= 850 ? `translateX(-${isNewCompany ? '0%' : '50%'})` : 'none' }}>
				{/* FORMULARIO DE NUEVA EMPRESA */}
				<NewCompanyForm
					phone={phone}
					isNewCompany={isNewCompany}
					preventReload={preventReload}
					changeForm={changeForm}
					saveOnBusinessDataEv={saveOnBusinessDataEv}
					savePhoneOnBusinessDataEv={savePhoneOnBusinessDataEv}
				/>

				{/* FORMULARIO DE SELECCIÓN DE EMPRESA */}
				<SelectBusinessForm
					isNewCompany={isNewCompany}
					changeForm={changeForm}
					selectedBusiness={selectedBusiness}
					setSelectedBusiness={setSelectedBusiness}
				/>
			</div>

			{/* BOTÓN PARA CAMBIAR DE FORMULARIO */}
			{w <= 850 && (
				<Button onClick={toggleForm} className={Styles.altBtn}>
					{isNewCompany ? lang.business.yetBrand.altBtn : lang.business.newBrand.altBtn}
				</Button>
			)}

			{/* BOTÓN DE ENVIAR */}
			<Button className={Styles.continue} disabled={validateContinueEv()} onClick={saveFormDataEv}>
				{lang.business.next}
				<ArrowForward />
			</Button>
		</div>
	)
}

export default CompanyView
