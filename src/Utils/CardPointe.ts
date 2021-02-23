// PAGAR
export const processPayment = async (data: CardPointeData) => {
	// FETCH
	const request = await fetch('https://fts.cardconnect.com/cardconnect/rest/auth', {
		method: 'POST',
		body: JSON.stringify({
			...data,
			merchid: '266389421881',
			currency: 'USD',
		}),
		headers: {
			Authorization: 'Basic bWFtbWFtYXI6YkFjckBIQ3I5I1dLZ1k4QHFUR0Q=',
			'Content-Type': 'application/json',
		},
	})
	return request.json()
}
