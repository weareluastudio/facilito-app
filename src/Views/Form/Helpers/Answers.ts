// TOOLS
import { En } from 'Env/Strings'
import { answerStringDate } from 'Utils/Tools'

// REDUCIR RESPUESTAS
export const reduceAnswers = (data: any, dataCopy: any, badge: string, lang: En) => {
	const tmpData = {
		...dataCopy,
		personal_name_0: {
			quest: `👨 ${lang.newForm.personalOptions.name}`,
			answer: data.personal_name_0,
		},
		personal_email_0: data.personal_email_0
			? {
					quest: `📮 ${lang.newForm.personalOptions.fields[1]}`,
					answer: data.personal_email_0,
			  }
			: undefined,
		personal_phone_0: data.personal_phone_0
			? {
					quest: `📞 ${lang.newForm.personalOptions.fields[0]}`,
					answer: data.personal_phone_0,
			  }
			: undefined,
		personal_address_0: data.personal_address_0
			? {
					quest: `📪 ${lang.newForm.personalOptions.fields[2]}`,
					answer: data.personal_address_0,
			  }
			: undefined,
		personal_instructions_0: data.personal_instructions_0
			? {
					quest: `🔍 ${lang.newForm.personalOptions.fields[3]}`,
					answer: data.personal_instructions_0,
			  }
			: undefined,
	}

	// ELIMINAR DATOS PERSONALES
	Object.keys(tmpData).forEach((key: string) => {
		if (tmpData[key] === undefined) delete tmpData[key]
		if (key.startsWith('multiple')) delete tmpData[key]
		if (key.startsWith('extras')) delete tmpData[key]
		if (key.startsWith('link')) delete tmpData[key]
		if (key.startsWith('products')) {
			const answer = tmpData[key].answer
			if (answer && typeof answer === 'object') {
				tmpData[key].answer = answer
					.map(
						(resp: (string | number)[], productIndex: number) =>
							`${resp[0]} - ${badge} ${parseFloat(resp[1].toString()).toFixed(2)} ${tmpData[
								`extras_${key}`
							].answer[productIndex]
								.map(
									(ex: ExtraOpcional) =>
										`\n    + ${ex.name}${ex.price > 0 ? ' - ' : ''}${ex.price > 0 ? badge : ''} ${
											ex.price > 0 ? ex.price.toFixed(2) : ''
										}`
								)
								.join('')}`
					)
					.join('\n\n')
			} else delete tmpData[key]
		}
		if (!tmpData[key]) delete tmpData[key]
		if (tmpData[key] && !tmpData[key].answer) delete tmpData[key]
		if (key.startsWith('summary')) delete tmpData[key]
		if (key.startsWith('discountTotal')) delete tmpData[key]
		if (key.startsWith('taxesPrice')) delete tmpData[key]
		if (key.startsWith('cardPrice')) delete tmpData[key]
		if (key.startsWith('shippingPrice')) delete tmpData[key]
	})

	// RETORNO
	return tmpData
}

// TRADUCIR FECHAS
export const reduceDates = (filteredData: any, lang: En) => {
	// COPIAR
	const customDates = { ...filteredData }
	Object.keys(customDates).forEach((key: string) => {
		if (key.startsWith('date')) {
			customDates[key].quest = '📆 ' + customDates[key].quest
			customDates[key].answer = `${answerStringDate(customDates[key].answer[0])}${
				customDates[key].answer.length === 2
					? `- ${answerStringDate(customDates[key].answer[1])}`
					: ''
			}`
		} else if (key.startsWith('short')) customDates[key].quest = '🗒 ' + customDates[key].quest
		else if (key.startsWith('long')) customDates[key].quest = '📄 ' + customDates[key].quest
		else if (key.startsWith('radios')) customDates[key].quest = '🔘 ' + customDates[key].quest
		else if (key.startsWith('checkboxes')) customDates[key].quest = '✅ ' + customDates[key].quest
		else if (key.startsWith('select')) customDates[key].quest = '🗂 ' + customDates[key].quest
		else if (key.startsWith('products')) {
			if (key === 'products_0') customDates[key].quest = '🏷 ' + lang.form.summary.searched
			else customDates[key].quest = '🏷 ' + customDates[key].quest
		} else if (key.startsWith('total')) customDates[key].quest = '💰 ' + customDates[key].quest
		else if (key.startsWith('payMethod')) customDates[key].quest = '💵 ' + customDates[key].quest
		else if (key.startsWith('shippingMethod'))
			customDates[key].quest = '🚘 ' + customDates[key].quest
		else if (key.startsWith('coupon')) customDates[key].quest = '🎟️ ' + customDates[key].quest
	})

	// RETORNO
	return customDates
}

//AIzaSyAwWXWg7FaK8INgl47k9nkQE_mOvJLWdEc
