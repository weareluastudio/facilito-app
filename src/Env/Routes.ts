interface RoutesProps {
	forms: string
	newForm: string
	company: string
	answers: string
	visitor: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/nuevo',
	forms: '/formularios',
	answers: '/f/respuestas',
	visitor: '/f/visitante',
}

export default ROUTES
