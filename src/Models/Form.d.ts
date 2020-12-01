interface Form {
	company: {
		picture: string | null
		name: string
		user: string
	}
	title: string
	description: string
	background: string
	id: string
	public: boolean
	components: BlockComponent[]
	payMethod?: 'cash' | 'card'
}

interface FormComponentItemProps {
	icon: JSX.Element
	text: string
	ref?: any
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
	constHelper?: string
	isRadio?: boolean
	isVideo?: boolean
	isLong?: boolean
	error?: boolean
	value?: any
}

interface FormAnswer {
	data: any[]
}
