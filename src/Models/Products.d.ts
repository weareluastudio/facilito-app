interface Product {
	title: string
	description: string
	category: string
	picture: string
	price: number
	promoPrice?: number
	isPromo: boolean
	unit: 1 | 0.5 | 0.25
	unitName: string
	sku: string
	count: number
	stockOption: 'inf' | 'lim' | 'ctn'
	active: boolean
	feactured: boolean
}

interface ProductSlider {
	description: string
	products: Product[]
	getTotalPrice: any
}
