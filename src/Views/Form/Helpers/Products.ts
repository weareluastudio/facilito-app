// REMOVER PRODUCTO
const removeProducts = (
	values: any,
	index: number,
	key: string,
	setFieldValue: (name: string, value: any) => unknown
) => () => {
	// PRODUCTOS
	let products = values[key]

	if (typeof products === 'object') {
		// FILTRAR PRODUCTOS
		products = products.filter((_pr: string, pIndex: number) => pIndex !== index)

		// PRECIO TOTAL
		const totalPrice = products
			.map((productVal: number[]) => productVal[1])
			.reduce((price: number, nextPrice: number) => price + nextPrice, 0)

		// EXTRAS
		let extras = values[`extras_${key}`]
		if (extras && typeof extras === 'object') {
			extras = extras.filter((_ex: string, pIndex: number) => pIndex !== index)
		}

		setFieldValue(key, products)
		setFieldValue(`summary_${key}`, totalPrice)
		setFieldValue(`extras_${key}`, extras)
	}
}

export default removeProducts
