import { getCallable } from './Functions'
import { getCountryCode, getIP } from './Location'

// HACER PAGO CON FORMULARIO
export const makePaymentWithFormData = async (
	data: any,
	badge: string,
	cardData: CardPointeData
) => {
	// FUNCTION
	const processPayment = await getCallable('processPayment')

	// PRODUCTOS
	let totalProductsPrice: number = 0
	let totalCount: number = 0
	let sku: string[] = []
	let names: string[] = []

	// RECORRER
	Object.keys(data).forEach((key: string) => {
		if (key.startsWith('products')) {
			if (data[key] && typeof data[key] === 'object') {
				totalCount += 1
				data[key].forEach((product: (string | number)[]) => {
					totalProductsPrice += +product[1]
					sku.push('' + product[4])
					names.push('' + product[0])
				})
			}
		}
	})

	// CREAR REQUEST
	const now: Date = new Date()
	const paymentData: PaymentData = {
		cliente: {
			firstName: data.personal_name_0?.toString().split(' ')[0],
			lastName: data.personal_name_0?.toString().split(' ')[0],
			street1: '',
			country: await getCountryCode(),
			city: '',
			state: '',
			postalCode: '',
			email: data.personal_email_0?.toString(),
			ipAddress: await getIP(),
			phone: parseInt(
				data.personal_phone_0 ? data.personal_phone_0.toString().replace('+', '') : '0',
				10
			),
			total: parseFloat(data.total ? data.total?.replace(badge, '').substr(1) : '0'),
			fecha_transaccion: `${now
				.toLocaleDateString('ko-KR')
				.replace(/\. /g, '-')
				.slice(0, -1)} ${now.toLocaleTimeString('en-US').slice(0, -3)}`,
		},
		tarjetaPagalo: {
			nameCard: cardData.name,
			accountNumber: cardData.account,
			expirationMonth: cardData.expiry?.slice(0, 2),
			expirationYear: cardData.expiry?.slice(2, 4),
			CVVcard: cardData.cvv2,
		},
		detalle: {
			id_producto: sku.join(', '),
			nombre: names.join(', '),
			precio: totalProductsPrice / totalCount,
			cantidad: totalCount,
			tipo: 'producto',
			subtotal: totalProductsPrice,
		},
	}

	// LLAMAR Y RETORNAR
	const requestPayment = await processPayment(paymentData)
	return requestPayment
}
