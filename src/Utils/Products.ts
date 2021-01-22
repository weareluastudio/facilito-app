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
export const getProduct = async (id: string) => {
	const col = await getCollection('products')
	const doc = col.doc(id)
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
export const deleteProduct = async (id: string) => {
	const col = await getCollection('products')
	const product = col.doc(id)
	return product.delete()
}

// ACTUALIZAR UN PRODUCTO
export const updateProduct = async (id: string, data: Product | any, merge: boolean = true) => {
	const col = await getCollection('products')
	const product = col.doc(id)
	return product.set(data, { merge })
}

// EDITAR CATEGORIAS
export const changeCategoryProducts = async (oldCategory: string, newCategory: string) => {
	const col = await getCollection('products')
	const docs = await col.get()
	docs.forEach((doc)=>{
		if(doc.data().category === oldCategory){
			doc.ref.update({category: newCategory})
		}
	})

	console.log(docs)
}
