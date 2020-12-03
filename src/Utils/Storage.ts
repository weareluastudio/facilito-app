const savePicture = async (file: File, companyUrl: string, id: number | string, folder: string) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/storage')

	// STORAGE
	const str = frb.default.storage()
	const ref = str.ref(`/${companyUrl}/${folder}/${id.toString()}`)

	// REF DE URL DESDE CLOUD
	await ref.put(file)
	const url = await ref.getDownloadURL()

	// URL DE DESCARGA
	return url
}

export default savePicture
