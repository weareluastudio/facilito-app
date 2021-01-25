interface FormComponent {
	id: number
	name: string
	background: string
	color: string
	required: boolean
}

interface BlockComponent extends FormComponent {
	[index: keyof BlockComponent]: typeof FormComponent[keyof FormComponent]
	daysOfWeek?: boolean[]
	time?: (Date | null)[]
	reservations?: number
	products?: string[]
	duration?: number
	values?: string[]
	helper: string
	label: string
	href?: string
	text: string
	src?: string
	alt?: string
}
