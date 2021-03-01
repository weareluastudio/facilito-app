// REACT
import React, { useEffect, useState } from 'react'

const Landing = () => {
	const [page, setPage] = useState<null | string>(null)
	useEffect(() => {
		fetch('/landing/css/facilito-app.webflow.css')
			.then(async () => {
				await fetch('/landing/css/normalize.css')
				await fetch('/landing/css/webflow.css')
				return (await fetch('/landing/index.html')).text()
			})
			.then(setPage)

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
		<div
			dangerouslySetInnerHTML={{
				__html: page || '',
			}}
		/>
	)
}

export default Landing
