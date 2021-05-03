// PATH
export const evaluatePath: (path: string) => boolean = (path: string) => {
	// MOSTRAR
	if (/\/f\/.+\/respuestas+$/.test(path)) return false
	if (/\/f\/.+\/.+$/.test(path)) return true
	if (path === '/formularios') return true
	if (path === '/productos') return true
	if (/\/calendario$/.test(path)) return true
	// OCULTAR
	else return false
}
