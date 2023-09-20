import React from 'react'

import Bills from 'views/bills'

import withAuth from 'components/hoc/auth'

const FacturasPage = () => {
	return <Bills />
}

export default withAuth(FacturasPage)
