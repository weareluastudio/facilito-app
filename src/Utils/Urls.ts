import { getCallable } from './Functions'

// LEER FORMULARIO
const setFormBitly = async (bitlyRequest: BitlyRequest) => {
	// LEER
	const setBitly = await getCallable('setBitly')
	return setBitly(bitlyRequest)
}

// GUARDAR URL
export const saveUrl = async (alreadyBitly: boolean, bitlyRequest: BitlyRequest) => {
	// AGREGAR
	if (!alreadyBitly) return setFormBitly(bitlyRequest)
}
