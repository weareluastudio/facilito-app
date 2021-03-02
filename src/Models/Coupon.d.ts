interface Coupon {
	type: 'promo' | 'discount'
	id: string
	factors?: number[]
	products?: Partial<Product>[]
	percent?: number
	count: number
	enable: boolean
}
