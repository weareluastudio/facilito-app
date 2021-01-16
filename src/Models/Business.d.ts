interface Business {
	[index: string]: string | 'Tecnología' | string[] | undefined
	name: string
	category: 'Tecnología'
	url: string
	phone: string

	// DATOS AGREGADOS
	description?: string
	forms?: string[] // lista de IDs de formularios
	users?: string[] // lista de emails de usuarios
	products?: string[]
	picture?: string
	categories?: string[] // Listado de categorías personales
	badge: string
	lang: 'es' | 'en'
	background?: string 
}

interface Admission {
	user: {
		email?: string
		phone: string | null
		picture: string | null
		name: string
	}
	business: Business
}
