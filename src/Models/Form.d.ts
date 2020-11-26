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
