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

// NOTIFICACIONES
interface FormNotification {
	title: string
	body: string
}

// STRINGS
interface String {
	reset: () => string
}

type EmptyFunction = () => unknown
