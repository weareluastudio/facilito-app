interface RoutesProps {
	forms: string
	newForm: string
	company: string
	form: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/:formID',
	forms: '/formularios',
	form: '/f/:companyURL/:formID',
}

export default ROUTES
