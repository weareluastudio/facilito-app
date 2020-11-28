interface FormComponent {
	id: number
	name: string
	background: string
	color: string
	required: boolean
}

interface BlockComponent extends FormComponent {
	[index: keyof BlockComponent]: any
	text: string
	label: string
	helper: string
	values?: string[]
	src?: string
	alt?: string
}
