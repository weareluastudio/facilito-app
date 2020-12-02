interface RoutesProps {
	forms: string
	newForm: string
	company: string
	answers: string
	visitor: string
	edit: string
	form: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/:formID',
	forms: '/formularios',
	answers: '/f/:formID/respuestas',
	visitor: '/f/:companyURL/visitante',
	edit: '/f/:companyURL/editar',
	form: '/f/:companyURL/:formID',
}

export default ROUTES
