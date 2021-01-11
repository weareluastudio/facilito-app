// REACT
import { useEffect } from 'react'
import { updateProduct } from 'Utils/Products'

// RESTAURAR FOTOS
/* ------------------ NO USAR ESTE HOOK , ES SOLO PARA EMERGENCIAS ------------------ */
export const useRestoreProducts = (products: Product[], company: string) => {
	useEffect(() => {
		// FIREBASE
		if (products) {
			// RECORRER
			products.forEach((product: Product) => {
				// SKU
				const sku = product.sku

				// FIREBASE
				import('Keys/Firebase').then((frb) => {
					const firebase = frb.default

					// STORAGE
					import('firebase/storage').then(() => {
						// REF
						const str = firebase.storage()
						const ref = str.ref(`/${company}/products/${sku}`)

						// DESCARGAR
						ref?.getDownloadURL().then((url: string) => {
							const picture = [url]
							if (url) updateProduct(sku, { ...product, picture }, false)
						})
					})
				})
			}, [])
		}
	}, [products])
}
