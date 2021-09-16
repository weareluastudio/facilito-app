interface Product {
	sku: string
	title: string
	description: string
	category: string
	picture: string[]
	price: number
	promoPrice?: number
	isPromo: boolean
	unit: 1 | 0.5 | 0.25
	unitName: string
	count: number
	stockOption: 'inf' | 'lim' | 'ctn'
	active: boolean
	featured: boolean
	extras?: Extra[]
}
interface Extra {
	title: string
	type: number
	options: ExtraOpcional[]
	required: boolean
	cant?: number
}

interface ExtraOpcional {
	name: string
	price: number
}

interface CurrentProduct {
	index: number
	product: Product
}

interface ProductSelected {
	product: Product
	count: number
	extras: ExtendExtraOpt[]
	totalPrice: number
}

interface ExtendExtraOpt extends ExtraOpcional {
	title: string
}
