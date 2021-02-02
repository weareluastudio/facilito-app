// INICIAR CLIENTE
export const initClient = () => {
	// @ts-ignore
	gapi.load('client:auth2', () => {
		// @ts-ignore
		gapi.client.init({
			apiKey: '',
			clientId: '',
			discoveryDocs: '',
			scope: '',
		})
	})
}
