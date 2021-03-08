// REACT
import { useEffect } from 'react'

// TOOLS
import { findCouponsById } from '../Helpers/Tools'

// OBTENER CUPONES DE SELECTS
export const useFormCoupons = (
	setCurrentCoupon: React.Dispatch<React.SetStateAction<(Coupon | null)[]>>,
	formValues: any,
	formData?: Form
) => {
	useEffect(() => {
		// BUSCAR CUPONES EN FORMULARIO
		const formCoupons = Object.keys(formValues)
			.map((id: string) => {
				if (id.startsWith('coupons')) {
					return findCouponsById(formValues[id], formData?.components || [])
				} else return undefined
			})
			.filter((coupon: Coupon | undefined) => coupon !== undefined) as Coupon[]

		// ACTUALIZAR
		if (formCoupons.length > 0) setCurrentCoupon(formCoupons)
	}, [formValues, formData, setCurrentCoupon])
}
