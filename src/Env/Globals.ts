const toCamelCase = (text: string) => text.replace(text.charAt(0), text.charAt(0).toUpperCase())

// COLORES
interface IPColor {
	name: string
	value: string
}

// COLORES PRIMARIOS
const primaryColors: IPColor[] = [
	{ name: '--purple', value: '#511F73' },
	{ name: '--lightblue', value: '#1AA5BB' },
	{ name: '--blue', value: '#346898' },
]

// COLORES INMUTABLES
const baseColors: IColor[] = []

// PERMUTACIÓN DE COLORES
const colorPer: IColor[] = []

// RECORRER COLORES
primaryColors.forEach((pColor: IPColor) => {
	// RECORRER COLORES
	primaryColors.forEach((pSColor: IPColor) =>
		colorPer.push({
			name:
				pColor.name === pSColor.name
					? pColor.name
					: `${pColor.name}${toCamelCase(pSColor.name.substr(2))}`,
			value: pColor.value,
			darkValue: pSColor.value,
		})
	)
})

// COLORES FINALES
const colors: IColor[] = baseColors.concat(colorPer)

// DARKMODE
export const isDark: boolean =
	window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches

// EXPORTACIONES
export { colors }

// LISTA DE COMPONENTES ORDENADAS
const defFormComponent: FormContainerProps = {
	id: Math.round(Math.random() * 100000),
	name: 'short',
	background: '#ffff',
	color: '#333',
	required: false,
	text: '',
	label: 'Describe tu pregunta aquí, (Respuesta con máximo de 60 caracteres)',
	helper: 'Agrega un texto de ayuda',
	onCopy: () => {},
	onDelete: () => {},
	onChange: (_comp) => {},
}
export const formComponentsList: FormContainerProps[] = [
	// RESPUESTA CORTA
	{
		...defFormComponent,
		name: 'short',
		id: Math.round(Math.random() * 100000),
	},

	// PÁRRAFO
	{
		...defFormComponent,
		name: 'long',
		label: 'Describe tu pregunta aquí, (Respuesta con caracteres ilimitados)',
		id: Math.round(Math.random() * 100000),
	},

	// VARIAS OPCIONES
	{
		...defFormComponent,
		name: 'radios',
		label: 'Describe el titulo o pregunta para las opciones',
		id: Math.round(Math.random() * 100000),
	},

	// CASILLAS
	{
		...defFormComponent,
		name: 'checkbox',
		label: 'Describe el titulo o pregunta para las casillas',
		id: Math.round(Math.random() * 100000),
	},

	// DESPLEGABLE
	{
		...defFormComponent,
		name: 'select',
		label: 'Describe el titulo o pregunta para las opciones',
		id: Math.round(Math.random() * 100000),
	},

	// FECHA Y HORA
	{
		...defFormComponent,
		name: 'date',
		id: Math.round(Math.random() * 100000),
	},

	// TITULO
	{
		...defFormComponent,
		name: 'title',
		label: 'Describe el titulo de esta sección.',
		helper: 'Agregar una descripción',
		hideRequired: true,
		id: Math.round(Math.random() * 100000),
	},

	// IMAGE
	{
		...defFormComponent,
		name: 'image',
		src: '',
		alt: 'Agrega una descripción a la imagen',
		hideRequired: true,
		id: Math.round(Math.random() * 100000),
	},

	// VIDEO
	{
		...defFormComponent,
		name: 'video',
		src: '',
		alt: 'Agrega una descripción al video',
		hideRequired: true,
		id: Math.round(Math.random() * 100000),
	},
]
