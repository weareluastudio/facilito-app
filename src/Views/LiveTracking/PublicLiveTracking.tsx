import React from 'react'

// ESTILOS
import Styles from './PublicLiveTracking.module.scss'

export interface PublicLiveTrackingProps {}

const PublicLiveTracking: React.FC<PublicLiveTrackingProps> = () => {
	// EJEMPLO DE DATOS TRACKING
	const data = [
		{ name: 'Preparando' },
		{ name: 'En cocina' },
		{ name: 'Cocinando' },
		{ name: 'Listo para llevar' },
		{ name: 'Entregado' },
	]

	// POSICION DEL LIVE-TRACKING
	const pos: number = 2

	return (
		<section className={Styles.container}>
			<h1>Facilito Live-Tracking</h1>
			<div className={Styles.cont_live}>
				{data.map((dat_: { name: string; color?: string }, index: number) => {
					return (
						<div className={Styles.tracking} key={index}>
							<p>{dat_.name}</p>
							<div
								className={Styles.active}
								style={{ background: index < pos ? 'red' : 'green' }}
							/>
						</div>
					)
				})}
			</div>
		</section>
	)
}

export default PublicLiveTracking
