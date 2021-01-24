// TOOLS
import { stringToUrl } from 'Utils/Tools'

// GUARDAR DATOS
export const saveOnBusinessData = (
	setBusinessData: React.Dispatch<React.SetStateAction<Business>>,
	data: InputData
) => {
	setBusinessData((prevData: Business) => ({
		...prevData,
		[data.name]:
			data.name === 'url'
				? stringToUrl(data.value.toString()).toLowerCase()
				: data.value.toString(),
	}))
}

// GUARDAR TELÉFONO
export const savePhoneOnBusinessData = (
	setPhone: React.Dispatch<React.SetStateAction<string>>,
	setBusinessData: React.Dispatch<React.SetStateAction<Business>>,
	phone: string
) => {
	setPhone(phone)
	setBusinessData((prevData: Business) => ({
		...prevData,
		phone,
	}))
}
