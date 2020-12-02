const savePicture = async (file: File, companyUrl: string, id: number) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/storage')

	// STORAGE
	const str = frb.default.storage()
	const ref = str.ref(`/forms/${companyUrl}/${id.toString()}`)

	// REF DE URL DESDE CLOUD
	await ref.put(file)
	const url = await ref.getDownloadURL()

	// URL DE DESCARGA
	return url
}

export default savePicture
