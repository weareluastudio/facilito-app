interface RoutesProps {
	forms: string
	newForm: string
	company: string
	answers: string
	visitor: string
	edit: string
	form: string
	products: string
	newProduct: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/:formID',
	forms: '/formularios',
	answers: '/f/:formID/respuestas',
	visitor: '/e/:companyURL',
	edit: '/f/:companyURL/editar',
	form: '/f/:companyURL/:formID',
	products: '/:companyURL/productos',
	newProduct: '/:companyURL/p/create'
}

export default ROUTES
