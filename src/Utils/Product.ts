import { getCollection } from './DB'

// LEER PRODUCTO
export const getProduct = async (sku: string) => {
	const col = await getCollection('products')
	const doc = col.doc(sku)
	const data = (await doc.get()).data() as Product
	return data
}

// LEER TODOS LOS PRODUCTOS
export const getProducts = async () => {
	const col = await getCollection('products')
	const docs = (await col.get()).docs
	const products = docs.map((doc) => doc.data()) as Product[]
	return products
}
