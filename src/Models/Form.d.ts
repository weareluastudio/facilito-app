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
	hideRequired?: boolean
	onDelete: () => any
	onCopy: () => any
}

interface FormContainerMediaProps extends MediaComponent {
	hideRequired?: boolean
	onDelete: () => any
	onCopy: () => any
}
