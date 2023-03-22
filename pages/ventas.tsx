// REACT
import React from 'react'

// TIPOS
import type { NextPage } from 'next'

// VISTAS
import Venta from 'views/ventas'
import Head from 'components/head'
// import Info from 'components/info'

const Ventas: NextPage = () => (
	<>
		<Head />
		<Venta />
	</>
)

export default Ventas
