import { En } from 'Env/Strings'
import { getPosition, reverseGeocoding } from 'Utils/Location'

// CALCULAR PRECIO TOTAL
export const getTotalPrice = (values: any) => {
	return Object.keys(values)
		.map((resp: string) => {
			if (resp.startsWith('summary')) return values[resp]
			else return 0
		})
		.reduce((price: number, nextPrice: number) => price + nextPrice)
}

// CONTAR ITEMS
export const getProductsCounter: (values: any) => [number, number] = (values: any) => {
	// GLOBALES
	let cartItems = 0

	// RECORRER
	const productsCounterMap: number[] = Object.keys(values)
		.map((resp: string) => {
			if (resp.startsWith('product')) {
				if (typeof values[resp] === 'object') {
					// OBTENER CANTIDAD
					const respVals = [...values[resp]]
					cartItems += respVals.length
					const counts = respVals.map((product: string[]) =>
						parseInt(product[0].substr(0, product[0].indexOf('x') - 1))
					)
					return counts
				} else return false
			} else return false
		})
		.filter(Boolean)
		.flat() as number[]

	// CONTAR PRODUCTOS
	const productsCounter = productsCounterMap.reduce(
		(prevCount: number, nextCount: number) => prevCount + nextCount,
		0
	)

	// RETORNAR
	return [cartItems, productsCounter]
}

// ASIGNAR COMPONENTES DE LOCALIZACIÓN
export const setGeoRefs = async (
	formComponents: FormComponent[],
	geoReferences: React.MutableRefObject<FormAnswerItemContainer>,
	lang: En
) => {
	// CARGAR POSICIÓN
	getPosition().then(async (position: Position) => {
		const address: string = (
			await reverseGeocoding(position.coords.latitude, position.coords.longitude)
		).display_name

		// AGREGAR A RESPUESTAS
		let firstGeo: number = 0
		formComponents.forEach((component: FormComponent) => {
			if (component.name === 'geo' && firstGeo === 0) {
				// CREAR RESPUESTA
				// @ts-ignore
				geoReferences.current[`geo_${component.id}`] = {
					quest: '📍 ' + lang.form.geo,
					answer: address,
				}
				firstGeo++
			}
		})
	})
}
