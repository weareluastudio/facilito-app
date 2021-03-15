interface CardPointeData {
	account: string
	expiry: string
	amount: string
	name: string
	cvv2: string
}

interface PaymentData {
	cliente: {
		firstName: string
		lastName: string
		street1: string
		country: string
		city: string
		state: string
		postalCode: string
		email: string
		ipAddress: string
		phone: number
		total: number
		fecha_transaccion: string
	}

	tarjetaPagalo: {
		nameCard: string
		accountNumber: string
		expirationMonth: string
		expirationYear: string
		CVVcard: string
	}

	detalle: {
		id_producto: string
		nombre: string
		precio: number
		cantidad: number
		tipo: 'producto'
		subtotal: number
	}
}
