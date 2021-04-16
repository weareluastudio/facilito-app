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

// CALCULAR DESCUENTO
export const computeCoupon = (
	formValues: any,
	currentCoupon: (Coupon | null)[],
	totalPrice: number
) => {
	// PRECIOS DE PRODUCTOS [SKU, PRECIO][]
	const productsPriceMatrix = Object.keys(formValues)
		.map((resp: string) => {
			if (resp.startsWith('product') && formValues[resp] && typeof formValues[resp] === 'object') {
				const price: [number, string] = formValues[resp]
					.map((product: any) => Array(product[3]).fill([product[1] / product[3], product[4]]))
					.flat()
				return price
			} else return [-1, '']
		})

		.filter((prPrice: (number | string)[]) => prPrice[0] !== -1)
	// @ts-ignore
	const productsPrice = productsPriceMatrix.flat() as [number, string][]

	// PRECIO DE CUPÓN
	const couponDiscount: number[] = []

	// CALCULAR DESCUENTOS
	currentCoupon.forEach((coupon: Coupon | null) => {
		if (coupon) {
			if (coupon.type === 'discount') {
				if (coupon.products && coupon.products.length > 0) {
					// CALCULAR DESCUENTO POR PRODUCTO TOTAL
					const totalDiscount: number = productsPrice
						.map((productPrice: [number, string]) => {
							if (coupon.products && coupon.products.length > 0) {
								// BUSCAR EN CUPÓN
								const currentProductPrice: Partial<Product> | undefined = coupon.products.find(
									(product: Partial<Product>) => productPrice[1] === product.sku
								)

								// CALCULAR DESCUENTO
								if (currentProductPrice && coupon.percent)
									return productPrice[0] - productPrice[0] * (coupon.percent / 100)
								else return 0
							} else return 0
						})
						.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

					// AGREGAR
					couponDiscount.push(totalDiscount > 0 ? totalPrice - totalDiscount : totalDiscount)
				} else if (coupon.percent)
					couponDiscount.push(totalPrice - totalPrice * (coupon.percent / 100))
			} else {
				if (coupon.products && coupon.products.length > 0) {
					// CALCULAR DESCUENTO POR PRODUCTO TOTAL
					const totalDiscount: number = coupon.products
						.map((product: Partial<Product>) => {
							if (coupon.factors) {
								// BUSCAR PRECIOS
								const validProductsPrice = productsPrice.filter(
									(prPrice: [number, string]) => prPrice[1] === product.sku
								)
								// VALIDAR FACTORES
								if (validProductsPrice.length >= coupon.factors[0]) {
									/// CALCULAR DESCUENTO
									const productsTotalDiscount: number = validProductsPrice
										.map((vPrPrice: [number, string]) => vPrPrice[0])
										.filter(
											(_price: number, prIndex: number) =>
												prIndex < (coupon.factors ? coupon.factors[0] - coupon.factors[1] : 0)
										)
										.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

									// CALCULAR CANTIDAD DE DESCUENTOS
									return (
										productsTotalDiscount *
										Math.floor(validProductsPrice.length / (coupon.factors ? coupon.factors[0] : 1))
									)
								} else return 0
							} else return 0
						})
						.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

					// AGREGAR
					couponDiscount.push(totalDiscount)
				} else {
					if (coupon.factors) {
						// CALCULAR GRUPOS
						const difference: number = coupon.factors[0] - coupon.factors[1]
						const totalFactor: [number, string][] = [...productsPrice]

						// CALCULAR PRECIOS
						let counter: number = 0
						productsPrice.forEach((_price: [number, string], index: number) => {
							if (counter <= difference) {
								totalFactor[index] = [0, '']
								counter++
							} else counter = 0
						})

						// ENVIAR
						const totalDiscount = totalFactor
							.map((vPrPrice: [number, string]) => vPrPrice[0])
							.reduce((price: number, nextPrice: number) => price + nextPrice, 0)
						couponDiscount.push(totalDiscount)
					}
				}
			}
		}
	})

	// RETORNAR DESCUENTOS
	return couponDiscount
}
