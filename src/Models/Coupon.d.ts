interface Coupon {
	type: 'multiple' | 'discount' | 'product'
	id: string
	multiples?: number[]
	products?: Partial<Product>[]
	percent?: number
	count: number
	enable: boolean
}
