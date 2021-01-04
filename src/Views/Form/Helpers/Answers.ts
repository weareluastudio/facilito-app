// TOOLS
import { parseDate } from 'Utils/Tools'

// REDUCIR RESPUESTAS
export const reduceAnswers = (data: any, dataCopy: any, badge: string) => {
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
		if (key.startsWith('extras'))
			tmpData[key].answer = tmpData[key].answer
				.map((resp: Extra[]) =>
					resp.map((ex: Extra) => `${ex.title} - ${badge} ${ex.price}`).join(', ')
				)
				.join('\n')
		if (key.startsWith('products')) {
			console.log(tmpData[key].answer)
			tmpData[key].answer = tmpData[key].answer
				.map(
					(resp: (string | number)[], productIndex: number) =>
						`${resp[0]} - ${badge}${resp[1]} ${tmpData[`extras_${key}`].answer[productIndex]
							.map((ex: Extra) => `\n    + ${ex.title} - ${badge} ${ex.price}`)
							.join('')}`
				)
				.join('\n\n')
		}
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
		else if (key.startsWith('extras')) {
			customDates[key].quest = '📦 Extras de ' + customDates[key].quest
		}
	})

	// RETORNO
	return customDates
}
