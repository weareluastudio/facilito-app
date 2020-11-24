// INPUTS
interface InputData {
	name: string
	value: string | number
}

interface FormInput {
	label: string
	name: string
	field: string
	data?: string[]
	type: string
	autocomplete?: string
}

// COLORES
interface IColor {
	name: string
	value: string
	darkValue: string
}

// STRINGS
interface String {
	reset: () => any
}
