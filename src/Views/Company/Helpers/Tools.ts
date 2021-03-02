export const validateContinue = (
	isNewCompany: boolean,
	businessData: Business,
	selectedBusiness: Business | null
) => {
	if (isNewCompany) {
		if (
			businessData.name &&
			businessData.name.length > 0 &&
			businessData.url &&
			businessData.url.length > 0 &&
			businessData.category &&
			businessData.category.length > 0 &&
			businessData.phone &&
			businessData.phone.length > 0
		)
			return false
		else return true
	} else {
		if (selectedBusiness) return false
		else return true
	}
}
