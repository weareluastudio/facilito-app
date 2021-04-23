interface Form {
	company: {
		url: string
		user: string
	}
	banner: string
	includePersonalData: FormPersonalData
	title: string
	qr: string
	description: string
	background: string
	url: string
	public: boolean
	components: BlockComponent[]
	payMethod?: 'cash' | 'card'
	answersConnection?: ConnectionMethods
	id: string
	fclt?: string
	badge: string
	checkout?: FormCheckout
	lang: 'es' | 'en'
	tracking?: { name: string; color?: string }[]
}

interface FormCheckout {
	[index: string]: boolean | number
	taxesNotIncluded: boolean
	showcaseMode: boolean
	showSearch: boolean
	shippingNotIncluded: boolean
	minimumPurchase: number
	taxesPercentage: number
	cardPercentage: number
	shippingPrices?: ShippingPrice[]
	noEmptyCart: boolean
	allowSelectCategory: boolean
}

interface ShippingPrice {
	name: string
	price: number
}

interface FormCheckout {
	[index: string]: boolean | number
	taxesNotIncluded: boolean
	shippingNotIncluded: boolean
	minimumPurchase: number
	taxesPercentage: number
	cardPercentage: number
	shippingPrices?: ShippingPrice[]
	noEmptyCart: boolean
	allowSelectCategory: boolean
}

interface ShippingPrice {
	name: string
	price: number
}

interface FormUrl {
	url: string
	shortUrl?: string
}

interface FormContainer {
	answers?: FormAnswer
	schema: Form
}

interface FormPersonalData {
	[index: keyof FormPersonalData]: boolean
	phone: boolean
	email: boolean
	address: boolean
	instructions: boolean
}

interface FormComponentItemProps {
	icon: JSX.Element
	text: string
	ref?: unknown
}

// DATOS
interface ConnectionMethods {
	[index: string]: ('whatsapp' | 'email')[] | number | string
	methods: ('whatsapp' | 'email')[]
	whatsapp: number
	email: string
}

interface FormContainerProps extends BlockComponent {
	[index: string]: typeof BlockComponent[keyof BlockComponent]
	onChange?: (component: keyof BlockComponent, value: FormInputValue) => unknown
	onChangePersonalOptions?: (options: FormPersonalData) => unknown
	personalOptions?: FormPersonalData
	checkoutOptions?: FormCheckout
	onChangeCheckoutOptions?: (options: FormCheckout) => unknown
	onRequired?: (required: boolean) => unknown
	onFile?: (url: string) => unknown
	onDelete?: EmptyFunction
	onCopy?: EmptyFunction
	active?: boolean
	formId?: string
}
interface FormInputProps extends FormContainerProps {
	onAddValue?: (props: keyof BlockComponent) => (values: string[]) => unknown
	onWrite?: (props: keyof BlockComponent) => (ev: React.ChangeEvent) => unknown
	preview?: boolean
}

interface WriteFormComponent extends BlockComponent {
	error?: boolean
	value?: any
}

interface FormAnswer {
	data: FormAnswerItemContainer[]
	dates: Date[]
	states: number[]
}

interface FormAnswerItem {
	[index: string]: FormInputValue
	answer: FormInputValue
	quest: string
}

interface FormAnswerItemContainer {
	[index: string]: FormAnswerItem
}

interface FormInterface {
	forms: Form[]
	answers: (FormAnswer | undefined)[]
}

type FormInputValue =
	| string
	| string[]
	| boolean[]
	| number
	| (Date | null)[]
	| Product[]
	| boolean
	| Coupon[]

interface CustomFormState {
	title: string
	banner: string
	background: string
	description: string
	url: string
}

interface FcltRequest {
	target: string
	info: {
		companyID: string
		formID: string
	}
}

interface LiveTracking {
	formID: srtring
	formURL?: string
	companyID: string
	companyURL?: string
	options: LiveTrackingOption[]
}

interface LiveTrackingOption {
	name: string
	state: boolean
}
