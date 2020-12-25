import { parseDate } from 'Utils/Tools'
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

export const getInitialValues = (components: BlockComponent[], personalData: FormPersonalData) => {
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

	// PAIR
	const entries = new Map([...personalOptions, ...ids])
	const initialVals: any = Object.fromEntries(entries)
	const out = {
		personal_name_0: '',
		...initialVals,
	}
	return out
}

export const getValidation = (components: BlockComponent[], personalData: FormPersonalData) => {
	// MAPA DE IDS
	const personalOptionsList = getPersonalStrings(personalData)
	const personalOptions: [string, any][] = personalOptionsList[0].map(
		(option: boolean, key: number) => {
			// CONDICIONES
			let yupCondition: any = Yup.string()

			// ELEMENTOS
			if (key === 0) yupCondition = Yup.number()

			// OBLIGATORIO
			if (option) yupCondition = yupCondition.required('Este campo es obligatorio')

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
				component.name === 'select'
			)
				yupCondition = Yup.string()
			else if (component.name === 'checkboxes' || component.name === 'products') {
				yupCondition = Yup.array()
				if (component.required) yupCondition = yupCondition.min(1, 'Este campo es obligatorio')
			} else if (component.name === 'date') yupCondition = Yup.date().typeError('Fecha invalida')

			// OBLIGATORIO
			if (component.required) yupCondition = yupCondition?.required('Este campo es obligatorio')

			// KEYS
			if (component.name !== 'video' && component.name !== 'image' && component.name !== 'title')
				return [component.name + '_' + component.id, yupCondition]
			else return undefined
		})
		.filter((cp: any) => cp !== undefined) as [string, any][]

	// VALIDACIÓN
	const entries = new Map([...personalOptions, ...ids])
	const validation: any = Object.fromEntries(entries)

	const yup = Yup.object().shape({
		personal_name_0: Yup.string().required('El nombre es obligatorio'),
		...validation,
	})

	return yup
}

// REDUCIR RESPUESTAS
export const reduceAnswers = (data: any, dataCopy: any) => {
	const tmpData = {
		...dataCopy,
		personal_name_0: {
			quest: '👨 Nombre completo',
			answer: data.personal_name_0,
		},
		personal_email_0: data.personal_email_0
			? {
					quest: '✉️ Correo electrónico',
					answer: data.personal_email_0,
			  }
			: undefined,
		personal_phone_0: data.personal_phone_0
			? {
					quest: '📞 Número de teléfono',
					answer: data.personal_phone_0,
			  }
			: undefined,
		personal_address_0: data.personal_address_0
			? {
					quest: '📪 Dirección exacta',
					answer: data.personal_address_0,
			  }
			: undefined,
		personal_instructions_0: data.personal_instructions_0
			? {
					quest: '🔍 Observaciones',
					answer: data.personal_instructions_0,
			  }
			: undefined,
	}

	// ELIMINAR DATOS PERSONALES
	Object.keys(tmpData).forEach((key: string) => {
		if (tmpData[key] === undefined) delete tmpData[key]
		if (key.startsWith('multiple')) delete tmpData[key]
		if (key.startsWith('extras')) delete tmpData[key]
		if (key.startsWith('products'))
			tmpData[key].answer = tmpData[key].answer
				.map((resp: (string | number)[]) => `${resp[0]} - Q${resp[1]}`)
				.join('\n')
	})

	// RETORNO
	return tmpData
}

// TRADUCIR FECHAS
export const reduceDates = (filteredData: any) => {
	// COPIAR
	const customDates = { ...filteredData }
	Object.keys(customDates).forEach((key: string) => {
		if (key.startsWith('date')) {
			customDates[key].quest = '📆 ' + customDates[key].quest
			customDates[key].answer = `El ${parseDate(customDates[key].answer).toLocaleDateString(
				'en-GB'
			)} a las ${parseDate(customDates[key].answer).toLocaleTimeString('en-US')}`
		} else if (key.startsWith('short')) customDates[key].quest = '🗒 ' + customDates[key].quest
		else if (key.startsWith('long')) customDates[key].quest = '📄 ' + customDates[key].quest
		else if (key.startsWith('radios')) customDates[key].quest = '🔘 ' + customDates[key].quest
		else if (key.startsWith('checkboxes')) customDates[key].quest = '☑️ ' + customDates[key].quest
		else if (key.startsWith('select')) customDates[key].quest = '🗂 ' + customDates[key].quest
		else if (key.startsWith('products')) customDates[key].quest = '🛒 ' + customDates[key].quest
	})

	// RETORNO
	return customDates
}
