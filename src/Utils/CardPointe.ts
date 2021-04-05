// PAGAR
export const processPayment = async (data: CardPointeData, companyID: string) => {
	// FETCH
	const request = await fetch(
		`https://us-central1-facilito-app.cloudfunctions.net/cardPointePayment/?companyID=${companyID}`,
		{
			method: 'POST',
			body: JSON.stringify(data),
			headers: {
				'Content-Type': 'application/json',
			},
		}
	)
	const json = await request.json()

	// ERROR
	if (json.respstat !== 'A') throw new Error('pago declinado')
	else return json
}
