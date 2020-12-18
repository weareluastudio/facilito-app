interface FormComponent {
	id: number
	name: string
	background: string
	color: string
	required: boolean
}

interface BlockComponent extends FormComponent {
	[index: keyof BlockComponent]: any
	daysOfWeek?: boolean[]
	duration?: number
	values?: string[]
	time?: (Date | null)[]
	products?: Product[]
	helper: string
	label: string
	href?: string
	text: string
	src?: string
	alt?: string
}
