// YUP
import { En } from 'Env/Strings'
import * as Yup from 'yup'

export const getPersonalStrings: (personalData: FormPersonalData) => [boolean[], string[]] = (
	personalData: FormPersonalData
) => {
	const personalOptionsList = [
		personalData.phone,
		personalData.email,
		personalData.address,
		personalData.instructions,
	]
	const personalOptionsStr = [
		'personal_phone_0',
		'personal_email_0',
		'personal_address_0',
		'personal_instructions_0',
	]
	return [personalOptionsList, personalOptionsStr]
}

export const getInitialValues = (
	components: BlockComponent[],
	personalData: FormPersonalData,
	lang: En,
	checkout?: FormCheckout
) => {
	// MAPA DE IDS
	const personalOptionsList = getPersonalStrings(personalData)
	const personalOptions: [
		string,
		string
	][] = personalOptionsList[0].map((_opt: boolean, key: number) => [
		personalOptionsList[1][key],
		'',
	]) as [string, string][]

	// LISTA DE COMPONENTES
	const ids = components
		.map((component: BlockComponent) => {
			if (component.name !== 'video' && component.name !== 'image' && component.name !== 'title')
				return [component.name + '_' + component.id, component.name === 'date' ? null : '']
			else return undefined
		})
		.filter((cp: (string | null)[] | undefined) => cp !== undefined) as [string, string | null][]

	// VALIDAR TOTAL
	if (checkout?.noEmptyCart) ids.push(['total', null])

	// AGREGAR MÉTODO DE PAGO
	ids.push(['payMethod', lang.form.cart.pay[0]])

	// PAIR
	const entries = new Map([...personalOptions, ...ids])
	const initialVals: any = Object.fromEntries(entries)
	const out = {
		personal_name_0: '',
		...initialVals,
	}
	return out
}

export const getValidation = (
	components: BlockComponent[],
	personalData: FormPersonalData,
	lang: En,
	checkout?: FormCheckout
) => {
	// MAPA DE IDS
	const personalOptionsList = getPersonalStrings(personalData)
	const personalOptions: [string, any][] = personalOptionsList[0].map(
		(option: boolean, key: number) => {
			// CONDICIONES
			let yupCondition: any = Yup.string()

			// ELEMENTOS
			if (key === 0) yupCondition = Yup.number()

			// OBLIGATORIO
			if (option) yupCondition = yupCondition.required(lang.form.validation.required)

			// VALIDACIÓN
			return [personalOptionsList[1][key], yupCondition]
		}
	)
	const ids = components
		.map((component: BlockComponent) => {
			let yupCondition

			// CONDICIONES
			if (
				component.name === 'short' ||
				component.name === 'long' ||
				component.name === 'radios' ||
				component.name === 'select' ||
				component.name === 'coupons'
			)
				yupCondition = Yup.string()
			else if (component.name === 'checkboxes' || component.name === 'products') {
				yupCondition = Yup.array()
				if (component.required) yupCondition = yupCondition.min(1, lang.form.validation.required)
			} else if (component.name === 'date')
				yupCondition = Yup.array().typeError(lang.form.validation.date)

			// OBLIGATORIO
			if (component.required) yupCondition = yupCondition?.required(lang.form.validation.required)

			// KEYS
			if (component.name !== 'video' && component.name !== 'image' && component.name !== 'title')
				return [component.name + '_' + component.id, yupCondition]
			else return undefined
		})
		.filter((cp: any) => cp !== undefined) as [string, any][]

	// VALIDAR TOTAL
	if (checkout?.noEmptyCart) ids.push(['total', Yup.string().required()])

	// AGREGAR MÉTODO DE PAGO
	ids.push(['payMethod', Yup.string().required()])

	// VALIDACIÓN
	const entries = new Map([...personalOptions, ...ids])
	const validation: any = Object.fromEntries(entries)

	const yup = Yup.object().shape({
		personal_name_0: Yup.string().required(lang.form.validation.name),
		...validation,
	})

	return yup
}
