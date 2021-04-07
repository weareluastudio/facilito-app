const savePicture = async (file: File, companyID: string, id: number | string, folder: string) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/storage')

	// VALIDAR DIMENSIONES
	if (file.size / 1_000_000 > 10) throw new Error('Error de tamaño')

	// COMPRESS
	const compress = await (await import('browser-image-compression')).default

	const compressedFile = file.type.includes('video')
		? file
		: await compress(file, {
				maxSizeMB: 10,
		  }).catch(() => {
				throw new Error('Error al comprimir imagen')
		  })

	// STORAGE
	const str = frb.default.storage()
	const ref = str.ref(`/${companyID}/${folder}/${id.toString()}`)

	// REF DE URL DESDE CLOUD
	await ref.put(compressedFile)
	const url = await ref.getDownloadURL()

	// URL DE DESCARGA
	return url
}

export default savePicture
