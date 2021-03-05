interface RoutesProps {
	forms: string
	newForm: string
	company: string
	answers: string
	visitor: string
	edit: string
	calendar: string
	form: string
	template: string
	products: string
	newProduct: string
	admission: string
	editProduct: string
	liveTracking: string
	settingLiveTracking: string
	publicLiveTracking: string
}

const ROUTES: RoutesProps = {
	company: '/company',
	newForm: '/f/:formID',
	forms: '/formularios',
	answers: '/f/:formID/respuestas',
	visitor: '/e/:companyURL',
	edit: '/e/editar',
	form: '/f/:companyURL/:formURL',
	template: '/template',
	products: '/productos',
	newProduct: '/p/crear',
	editProduct: '/p/:product/editar',
	calendar: '/calendario',
	admission: '/a/:id',
	liveTracking: '/livetracking',
	settingLiveTracking: '/l/:formID/setting',
	publicLiveTracking: '/l/:companyURL/:formURL'
}

export default ROUTES
