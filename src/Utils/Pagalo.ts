import { getCountryCode, getIP, getPostalAndCity } from './Location'

// HACER PAGO CON FORMULARIO
export const generatePaymentFromForm = async (
	data: any,
	badge: string,
	cardData: CardPointeData
) => {
	// PRODUCTOS
	let productsDetails: PaymentData['detalle'] = []

	// RECORRER
	Object.keys(data).forEach((key: string) => {
		if (key.startsWith('products')) {
			if (data[key] && typeof data[key] === 'object') {
				data[key].forEach((product: (string | number)[]) => {
					// CREAR OBJETO DE DETALLE
					productsDetails.push({
						id_producto: product[4]?.toString(),
						nombre: product[0]?.toString().split(' x ')[1],
						precio: (+product[1] / +product[3]).toFixed(2),
						cantidad: +product[3],
						tipo: 'producto',
						Subtotal: (+product[1])?.toFixed(2),
					})
				})
			}
		}
	})

	// AGREGAR COBROS DE IMPUESTOS
	if (data.taxesPrice)
		productsDetails.push({
			id_producto: 'taxes',
			nombre: 'Impuestos',
			precio: data.taxesPrice.toFixed(2),
			cantidad: 1,
			tipo: 'servicio',
			Subtotal: data.taxesPrice.toFixed(2),
		})

	// AGREGAR COBROS DE TARJETA
	if (data.cardPrice)
		productsDetails.push({
			id_producto: 'card_percentage',
			nombre: 'Porcentaje de tarjeta',
			precio: data.cardPrice.toFixed(2),
			cantidad: 1,
			tipo: 'servicio',
			Subtotal: data.cardPrice.toFixed(2),
		})

	// AGREGAR COBROS DE DELIVERY
	if (data.shippingPrice)
		productsDetails.push({
			id_producto: 'shipping',
			nombre: 'Envío',
			precio: data.shippingPrice.toFixed(2),
			cantidad: 1,
			tipo: 'servicio',
			Subtotal: data.shippingPrice.toFixed(2),
		})

	// DATOS (PETICIONES)
	const now: Date = new Date()
	const countryCode: string = await getCountryCode()
	const postalAndCity: string[] = await getPostalAndCity()
	const ip: string = await getIP()

	const paymentData: PaymentData = {
		cliente: {
			currency: badge === 'GTQ ' ? badge.slice(0, -1) : badge.substr(1).slice(0, -1),
			firstName: data.personal_name_0?.toString().split(' ')[0],
			lastName: data.personal_name_0?.toString().split(' ')[1] || '',
			street1: data.personal_address_0 || '',
			country: countryCode,
			city: postalAndCity[1],
			state: countryCode,
			postalCode: postalAndCity[0],
			email: data.personal_email_0?.toString() || '',
			ipAddress: ip,
			phone:
				parseInt(
					data.personal_phone_0 ? data.personal_phone_0.toString().replace('+', '') : '0',
					10
				)?.toString() || '',
			Total: parseFloat(data.total ? data.total?.replace(badge, '').substr(1) : '0').toFixed(2),
			fecha_transaccion: `${now.getFullYear()}-${(now.getMonth() + 1)
				.toString()
				.padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now
				.toLocaleTimeString('en-US')
				.slice(0, -3)}`,
		},
		tarjetaPagalo: {
			nameCard: cardData.name,
			accountNumber: cardData.account,
			expirationMonth: cardData.expiry?.slice(0, 2),
			expirationYear: `20${cardData.expiry?.slice(2, 4)}`,
			CVVCard: cardData.cvv2,
		},
		detalle: productsDetails,
	}

	// RETORNAR DATOS
	return paymentData
}

// HACER PAGO CON FORMULARIO
export const makePaymentWithForm = async (paymentData: PaymentData, endpoint ='processPayment') => {
	// PETICIÓN
	const request = await fetch(
		`https://us-central1-facilito-app.cloudfunctions.net/${endpoint}`,
		{
			method: 'POST',
			body: JSON.stringify(paymentData),
			headers: {
				'Content-Type': 'application/json',
			},
		}
	)

	const json = await request.json()
	return json
}
