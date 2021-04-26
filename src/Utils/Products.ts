import { getCollection } from 'Utils/DB'

export const saveProduct = async (product: Product, companyID?: string) => {
	// COLLECTION
	const collection = await getCollection('products')

	if (companyID) {
		// DOCUMENTO DE EMPRESA
		const doc = collection.doc(companyID)

		// GUARDAR
		doc.set(
			{
				[product.sku]: product,
			},
			{ merge: true }
		)
		return product.sku
	}
}

// LEER PRODUCTO POR SKU
export const getProduct = async (id: string, companyID?: string) => {
	// COLECCIÓN
	const col = await getCollection('products')

	if (companyID) {
		// PRODUCTO
		const doc = col.doc(companyID)
		const product = (await doc.get()).data() as { [id: string]: Product }

		// BUSCAR
		if (product) {
			const data = product[id]
			return data
		} else {
			return undefined
		}
	}
}

// LEER PRODUCTO SIN IMPORTAR LA EMPRESA
export const getProducts = async (companyID?: string) => {
	// COLLECTION
	const col = await getCollection('products')

	if (companyID) {
		const productsDoc = col.doc(companyID)

		// PRODUCTOS
		const productsDocs = (await productsDoc.get()).data() as { [id: string]: Product }
		if (productsDocs) {
			const products = Object.keys(productsDocs).map((key: string) => productsDocs[key])
			// CREAR ARRAY
			return products
		}
	}
}

// BORRAR UN PRODUCTO
export const deleteProduct = async (id: string, companyID?: string) => {
	// COLLECTION
	const col = await getCollection('products')

	// BUSCAR
	if (companyID) {
		const companyDoc = col.doc(companyID)
		const companyProducts = (await companyDoc.get()).data() as { [id: string]: Product }

		// BORRAR
		delete companyProducts[id]
		companyDoc.set(companyProducts)
	}
}

// BORRAR FORMULARIO DE STORAGE
export const deleteProductFromStorage = async (sku: string, companyID?: string) => {
	if (companyID) {
		// FIREBASE
		const frb = await import('Keys/Firebase')
		await import('firebase/storage')

		// STORAGE
		const str = frb.default.storage()
		const refName: string = `/${companyID}/products`
		const ref = str.ref(refName)

		// LISTA
		const list = await ref.listAll()
		const deleteReq = list.items.map(async (list: firebase.default.storage.Reference) => {
			if (list.name.startsWith(sku)) list.delete()
		})

		// BORRAR
		await Promise.all(deleteReq)
	}
}

// ACTUALIZAR UN PRODUCTO
export const updateProduct = async (
	data: Partial<Product>,
	merge: boolean = true,
	companyID?: string,
	oldId?: string
) => {
	// BUSCAR
	const col = await getCollection('products')
	const companyProducts = col.doc(companyID)

	if (oldId) {
		// BORRAR ANTIGUO
		const tmpData = data as Product
		const products = (await companyProducts.get()).data() as { [id: string]: Product }
		delete products[oldId]

		// ACTUALIZAR
		products[data.sku?.toString() || ''] = tmpData
		return companyProducts.set(products)
	} else return companyProducts.set({ [data.sku?.toString() || '']: data }, { merge })
}

// ACTUALIZACIÓN MASIVA DE PRODUCTOS
export const bulkUpdateProducts = async (data: Partial<Product>[], companyID?: string) => {
	if (companyID) {
		// BUSCAR
		const col = await getCollection('products')
		const companyProducts = col.doc(companyID)
		const productsData = (await companyProducts.get()).data() as { [sku: string]: Product }

		// ACTUALIZAR
		data.forEach((product: Partial<Product>) => {
			// ACTUALIZAR
			if (product.sku) productsData[product.sku] = { ...productsData[product.sku], ...product }
		})

		// ASIGNAR PRODUCTO
		return companyProducts.set(productsData)
	}
}

// EDITAR CATEGORIAS
export const changeCategoryProducts = async (
	oldCategory: string,
	newCategory: string,
	companyID?: string
) => {
	if (companyID) {
		const col = await getCollection('products')
		const doc = col.doc(companyID)
		const products = (await doc.get()).data() as { [index: string]: Product; id: Product }

		// REMPLAZAR
		Object.keys(products).forEach((productKey: string) => {
			const currentProduct: Product = products[productKey] as Product
			if (currentProduct.category === oldCategory) products[productKey].category = newCategory
		})

		// ASIGNAR
		doc.set(products)
	}
}
