// PAGAR
export const processPayment = async (data: CardPointeData) => {
	// FETCH
	const request = await fetch('https://fts-uat.cardconnect.com/cardconnect/rest/auth/', {
		method: 'PUT',
		body: JSON.stringify({
			...data,
			merchid: '266389421881',
			ecomind: 'E',
			currency: 'USD',
			capture: 'Y',
		}),
		headers: {
			Authorization: 'Basic bWFtbWFtYXI6YkFjckBIQ3I5I1dLZ1k4QHFUR0Q=',
			'Content-Type': 'application/json',
		},
	})
	return request.json()
}
