export const getCountryCode = async () => {
	const ip = await fetch('https://ipapi.co/json/')
	const json = await ip.json()

	// CÓDIGO
	return json?.country_code || 'US'
}
