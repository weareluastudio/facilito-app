interface RoutesProps {
	forms: string
	newForm: string
	company: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/:formID',
	forms: '/formularios',
}

export default ROUTES
