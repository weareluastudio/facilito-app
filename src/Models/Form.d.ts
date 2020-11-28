interface Form {
	title: string
	description: string
	background: string
	id: string
	components: FormComponent[]
	payMethod: 'cash' | 'card'
}

interface FormComponentItemProps {
	icon: JSX.Element
	text: string
	ref?: any
}

interface FormContainerProps extends BlockComponent {
	[index: string]: any
	onChange?: (component: keyof BlockComponent, value: string | string[]) => any
	hideRequired?: boolean
	onDelete?: () => any
	onCopy?: () => any
}

interface FormInputProps extends FormContainerProps {
	onAddValue?: (props: keyof BlockComponent) => (values: string[]) => any
	onWrite?: (props: keyof BlockComponent) => (ev: any) => any
}
