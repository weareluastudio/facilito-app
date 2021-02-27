interface Coupon {
	type: 'multiple' | 'discount' | 'product'
	id: string
	multiples?: number[]
	product?: string
	percent: number
	count: number
	enable: boolean
}
