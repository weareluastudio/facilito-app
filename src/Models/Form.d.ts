interface Form {
	company: {
		picture: string | null
		name: string
		user: string
	}
	title: string
	qr: string
	description: string
	background: string
	id: string
	public: boolean
	components: BlockComponent[]
	payMethod?: 'cash' | 'card'
	answersConnection?: ConnectionMethods
}

interface FormComponentItemProps {
	icon: JSX.Element
	text: string
	ref?: any
}

// DATOS
interface ConnectionMethods {
	[index: string]: any
	methods: ('whatsapp' | 'email')[]
	whatsapp: number
	email: string
}

interface FormContainerProps extends BlockComponent {
	[index: string]: any
	onChange?: (component: keyof BlockComponent, value: string | string[]) => any
	onRequired?: (required: boolean) => any
	onFile?: (url: string) => any
	onDelete?: () => any
	onCopy?: () => any
	active?: boolean
}

interface FormInputProps extends FormContainerProps {
	onAddValue?: (props: keyof BlockComponent) => (values: string[]) => any
	onWrite?: (props: keyof BlockComponent) => (ev: any) => any
	preview?: boolean
}

interface WriteFormComponent extends BlockComponent {
	InputElement?: React.FC<any>
	isRadio?: boolean
	isVideo?: boolean
	isLong?: boolean
	error?: boolean
	value?: any
}

interface FormAnswer {
	data: any[]
	dates: Date[]
	states: ('confirmed' | 'new' | 'canceled')[]
}

interface FormAnswerItem {
	[index: string]: any
	answer: any
	quest: string
}
