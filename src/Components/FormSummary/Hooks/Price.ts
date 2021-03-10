// REACT
import { useEffect } from 'react'

// HOOK DE PRECIO
export const useSendTotalPrice = (
	setFieldValue: (name: string, value: string | null) => unknown,
	totalPrice: number,
	totalText: string
) => {
	// ENVIAR A FORM
	useEffect(() => {
		if (totalPrice === 0) setFieldValue && setFieldValue('total', null)
		else if (setFieldValue) setFieldValue('total', totalText)
	}, [totalPrice, setFieldValue, totalText])
}
