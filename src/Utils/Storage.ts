const savePicture = async (file: File, companyID: string, id: number | string, folder: string) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/storage')

	// COMPRESS
	const compress = await (await import('browser-image-compression')).default
	const compressedFile = await compress(file, {
		maxSizeMB: 5,
	}).catch(() => {
		throw new Error('Error al comprimir imagen')
	})

	// STORAGE
	const str = frb.default.storage()
	const ref = str.ref(`/${companyID}/${folder}/${id.toString()}`)

	// REF DE URL DESDE CLOUD
	await ref.put(compressedFile)
	const url = await compress.getDataUrlFromFile(compressedFile)

	// URL DE DESCARGA
	return url
}

export default savePicture
