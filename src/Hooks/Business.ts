// REACT
import { MutableRefObject, useEffect, useRef } from 'react'

// UTILS
import { getBusiness } from 'Utils/Business'

const useBusiness = (cb: (business: Business[]) => any) => {
	// COPIA
	const listRef: MutableRefObject<Business[] | null> = useRef(null)

	// FETCH
	useEffect(() => {
		if (listRef.current === null)
			getBusiness().then((business: Business[]) => {
				listRef.current = business
				cb(business)
			})
		else cb(listRef.current)
	}, [cb])
}

export default useBusiness
