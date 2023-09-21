import React from 'react'

import type { NextPage } from 'next'

import Head from 'components/head'
import Bills from 'views/bills'

import withAuth from 'components/hoc/auth'

const FacturasPage: NextPage = () => {
	return (
		<>
			<Head />
			<Bills />
		</>
	)
}

export default withAuth(FacturasPage)
