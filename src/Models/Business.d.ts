interface Business {
	[index: string]: string | 'Tecnología' | string[] | undefined
	name: string
	category: 'Tecnología'
	description: string
	phone: string

	// DATOS AGREGADOS
	users?: string[] // lista de emails de usuarios
}
