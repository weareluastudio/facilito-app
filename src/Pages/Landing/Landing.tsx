// REACT
import React, { useEffect, useState } from 'react'

// ESTILOS
import Styles from './Landing.module.scss'

// ASSETS
import Es from 'Assets/icons/es.png'
import En from 'Assets/icons/us.png'

const Landing = () => {
	const [page, setPage] = useState<null | string>(null)
	const [esPage, setEsPage] = useState<null | string>(null)
	const [enPage, setEnPage] = useState<null | string>(null)

	// CAMBIAR PAGINA
	const setEnCustomPage = () => setPage(enPage)
	const setEsCustomPage = () => setPage(esPage)

	useEffect(() => {
		fetch('/landing/css/facilito-app.webflow.css')
			.then(async () => {
				await fetch('/landing/css/normalize.css')
				await fetch('/landing/css/webflow.css')
				return (await fetch('/landing/index.html')).text()
			})
			.then((strPage) => {
				setPage(strPage)
				setEsPage(strPage)
				fetch('/landing/en.html').then(async (req) => {
					const text = await req.text()
					setEnPage(text)
				})
			})

		const script = document.createElement('script')
		const script2 = document.createElement('script')
		const script3 = document.createElement('script')

		script.src = '/landing/js/webflow.js'
		script3.src = 'https://sealserver.trustwave.com/seal.js?code=365396c865934bcf9a407d844e339ed1'
		script2.src =
			'https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=5fdb9eb401b27752a5e1e735'

		script2.integrity = 'sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0='
		script2.crossOrigin = 'anonymous'
		document.body.appendChild(script2)
		document.body.appendChild(script3)
		setTimeout(() => {
			document.body.appendChild(script)
		}, 500)
		return () => {
			try {
				document.body.removeChild(script2)
				document.body.removeChild(script)
				document.body.removeChild(script3)
			} catch {}
		}
	}, [])

	return (
		<>
			<div className={Styles.btns}>
				<button onClick={setEnCustomPage}>
					<img src={En} alt='En' />
				</button>
				<button onClick={setEsCustomPage}>
					<img src={Es} alt='Es' />
				</button>
			</div>
			<div
				dangerouslySetInnerHTML={{
					__html: page || '',
				}}
			/>
		</>
	)
}

export default Landing
