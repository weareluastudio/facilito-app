// BUSCAR CUPONES CON ID
export const findCouponsById = (couponCode: string, components: BlockComponent[]) => {
	// BUSCAR CUPÓN
	let validCoupon: Coupon | undefined
	components.forEach((component: BlockComponent) => {
		component.coupons?.forEach((coupon: Coupon) => {
			if (coupon.id.toUpperCase() === couponCode && coupon.enable && coupon.count > 0)
				validCoupon = coupon
		})
	})
	return validCoupon
}
