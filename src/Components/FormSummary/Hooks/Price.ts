// REACT
import { useEffect } from 'react'

// HOOK DE PRECIO
export const useSendTotalPrice = (
	setFieldValue: (name: string, value: string | null | number) => unknown,
	badge: string,
	totalPrice: number,
	discountTotal: number,
	taxesPrice: number,
	cardPrice: number,
	shippingPrice: number
) => {
	// ENVIAR A FORM
	useEffect(() => {
		if (totalPrice === 0) setFieldValue && setFieldValue('total', null)
		else if (setFieldValue) {
			// IMPUESTOS , DELIVERY Y DESCUENTOS
			setFieldValue('discountTotal', discountTotal)
			setFieldValue('taxesPrice', taxesPrice)
			setFieldValue('cardPrice', cardPrice)
			setFieldValue('shippingPrice', shippingPrice)

			// TOTAL
			setFieldValue(
				'total',
				`${badge} ${(totalPrice - discountTotal + taxesPrice + cardPrice + shippingPrice).toFixed(
					2
				)}`
			)
		}
	}, [badge, totalPrice, setFieldValue, discountTotal, taxesPrice, cardPrice, shippingPrice])
}
