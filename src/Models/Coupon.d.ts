interface Coupon {
	type: 'multiple' | 'discount' | 'product'
	id: string
	multiples?: number[]
	product?: Partial<Product>
	percent?: number
	count: number
	enable: boolean
}
