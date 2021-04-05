export const getCountryCode = async () => {
	const ip = await fetch('https://ipapi.co/json/')
	const json = await ip.json()

	// CÓDIGO
	return json?.country_code || 'US'
}

export const getIP = async () => {
	const ip = await fetch('https://ipapi.co/json/')
	const json = await ip.json()

	// CÓDIGO
	return json?.ip
}

export const getPostalAndCity = async () => {
	const ip = await fetch('https://ipapi.co/json/')
	const json = await ip.json()

	// CÓDIGO
	return [json.postal, json.city]
}

export const getPosition: () => Promise<Position> = () => {
	return new Promise((resolve, reject) => {
		if ('geolocation' in navigator) {
			navigator.geolocation.getCurrentPosition(resolve, (err) => reject(err), {
				enableHighAccuracy: true,
			})
		}
	})
}

export const reverseGeocoding = async (lat: number, lon: number) => {
	// FETCH
	const gGeocodingAPI: string = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=AIzaSyDe_C11fr8huOOTrcwAWANAe7JRTtgH13k`

	const gData = await fetch(gGeocodingAPI)
	const gJson = await gData.json()
	let address: string = ''

	console.log('%cFETCH GOOGLE REVERSE GEOCODING API', 'color:lightblue;font-weight:bold')

	// CREAR DIRECCIÓN
	if (gJson.results[1])
		address = `${gJson.results[1].address_components[0].long_name}, ${gJson.results[1].address_components[2].long_name}, ${gJson.results[1].address_components[3].long_name}`
	return { display_name: address }
}
