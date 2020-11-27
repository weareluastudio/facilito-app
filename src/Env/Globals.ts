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
const defFormComponent: BlockComponent | MediaComponent = {
	id: 0,
	name: 'short',
	background: '#ffff',
	color: '#333',
	required: false,
	text: '',
	label: 'Describe tu pregunta aquí, (Respuesta con máximo de 60 caracteres)',
	helper: 'Agrega un texto de ayuda',
}
export const formComponentsList: (BlockComponent | MediaComponent)[] = [
	// RESPUESTA CORTA
	{
		...defFormComponent,
		name: 'short',
	},

	// PÁRRAFO
	{
		...defFormComponent,
		name: 'long',
		label: 'Describe tu pregunta aquí, (Respuesta con caracteres ilimitados)',
	},

	// VARIAS OPCIONES
	{
		...defFormComponent,
		name: 'options',
		label: 'Describe el titulo o pregunta para las opciones',
	},

	// CASILLAS
	{
		...defFormComponent,
		name: 'checkbox',
	},

	// DESPLEGABLE
	{
		...defFormComponent,
		name: 'select',
	},

	// FECHA Y HORA
	{
		...defFormComponent,
		name: 'date',
	},
]
