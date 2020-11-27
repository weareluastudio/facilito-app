interface RoutesProps {
	forms: string
	newForm: string
	company: string
	answers: string
	visitor: string
	edit: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/nuevo',
	forms: '/formularios',
	answers: '/f/respuestas',
	visitor: '/f/visitante',
	edit: '/f/editar'
}

export default ROUTES
