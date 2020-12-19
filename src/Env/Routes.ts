interface RoutesProps {
	forms: string
	newForm: string
	company: string
	answers: string
	visitor: string
	edit: string
	calendar: string
	form: string
	products: string
	newProduct: string
	admission: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/:formID',
	forms: '/formularios',
	answers: '/f/:formID/respuestas',
	visitor: '/e/:companyURL',
	edit: '/e/:companyURL/editar',
	form: '/f/:companyURL/:formURL',
	products: '/productos',
	newProduct: '/p/crear',
	calendar: '/calendario',
	admission: '/a/:id',
}

export default ROUTES
