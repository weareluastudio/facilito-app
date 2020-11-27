interface FormComponent {
	id: number
	name: string
	background: string
	color: string
	required: boolean
}

interface BlockComponent extends FormComponent {
	text: string
	label: string
	helper: string
	inlines?: InlineComponent[]
	values?: string[]
}

interface MediaComponent extends BlockComponent {
	src?: string
	alt?: string
}
