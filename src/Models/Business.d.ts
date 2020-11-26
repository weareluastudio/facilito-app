interface Business {
	[index: string]: string | 'Tecnología' | string[] | undefined
	name: string
	category: 'Tecnología'
	url: string
	phone: string

	// DATOS AGREGADOS
	description?: string
	users?: string[] // lista de emails de usuarios
	picture?: string
}
