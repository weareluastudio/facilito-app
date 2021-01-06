interface Product {
	id: string
	title: string
	description: string
	category: string
	picture: string[]
	price: number
	promoPrice?: number
	isPromo: boolean
	unit: 1 | 0.5 | 0.25
	unitName: string
	sku: string
	count: number
	stockOption: 'inf' | 'lim' | 'ctn'
	active: boolean
	featured: boolean
	extras?: Extra[]
}

interface Extra {
	title: string
	price: number
}

interface CurrentProduct {
	index: number
	product: Product
}

interface ProductSelected {
	product: Product
	count: number
	extras: Extra[]
	totalPrice: number
}
