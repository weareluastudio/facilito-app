import { getCollection } from 'Utils/DB'

export const saveProduct = async (product: Product) => {
	const collection = await getCollection('products')
	const doc = collection.doc()
	const id = doc.id
	product.id = id
	if ((await doc.get()).exists) {
		throw new Error('Ya existe el producto')
	} else {
		await doc.set(product)
		return id
	}
}

// LEER PRODUCTO POR SKU
export const getProduct = async (sku: string) => {
	const col = await getCollection('products')
	const doc = col.doc(sku)
	const data = (await doc.get()).data() as Product
	return data
}

// LEER PRODUCTO SIN IMPORTAR LA EMPRESA
export const getProducts = async () => {
	const col = await getCollection('products')
	const docs = (await col.get()).docs
	const products = docs.map((doc) => doc.data()) as Product[]
	return products
}

// BORRAR UN PRODUCTO
export const deleteProduct = async (sku: string) => {
	const col = await getCollection('products')
	const product = col.doc(sku)
	return product.delete()
}

// ACTUALIZAR UN PRODUCTO
export const updateProduct = async (id: string, data: Product | any, merge: boolean = true) => {
	const col = await getCollection('products')
	const product = col.doc(id)
	return product.set(data, { merge })
}
