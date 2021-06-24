// IMPORTACIONES
import { createMuiTheme } from '@material-ui/core/styles'
import { colors } from 'Env/Globals'
import { getCallable } from './Functions'

// CAMBIAR UN COLOR
const changeColor = (selectedColor: IColor, dark: boolean) => {
	// SELECCIONAR BODY
	const body: HTMLElement = document.body

	// CAMBIAR PROPIEDAD
	body.style.setProperty(selectedColor.name, dark ? selectedColor.darkValue : selectedColor.value)
}

// CAMBIAR TODOS
export const toggleDarkMode = () => {
	// LEER VARIABLE GLOBAL
	const darkValue: boolean = window.localStorage.getItem('darkMode') === '1'

	// RECORRER CAMBIOS
	colors.forEach((color: IColor) => changeColor(color, darkValue))
}

// ALERTA DE ACTUALIZACIONES
export const updateApp = () => {
	import('react').then(({ createElement }) => {
		import('Assets/general/update.svg').then((UpdateSVG) => {
			// IMAGEN
			const image = createElement('img', {
				alt: 'Update',
				src: UpdateSVG.default,
				style: {
					width: '100%',
					marginTop: '20px',
				},
			})

			// ACTUALIZAR APP
			try {
				window.navigator.serviceWorker
					.getRegistration()
					.then((reg: ServiceWorkerRegistration | undefined) => {
						reg?.addEventListener('updatefound', () => {
							const worker = reg.installing
							worker?.addEventListener('statechange', () => {
								if (worker.state === 'installed') {
									window.Alert({
										type: 'confirm',
										fixed: true,
										body: 'Hay una nueva actualización disponible, ¿deseas actualizar?',
										title: 'Actualización',
										confirmText: 'Recargar',
										customElements: image,
										onConfirm: () => window.location.reload(),
									})
									worker.postMessage({ type: 'SKIP_WAITING' })
								}
							})
						})
					})
			} catch (error) {
				console.log(error)
			}
		})
	})
}

// ALERTA DE ERROR
export const onError = (body: string) =>
	window.Alert({
		type: 'error',
		title: 'Ocurrió un error',
		body,
	})

// STRINGS
// eslint-disable-next-line no-extend-native
String.prototype.reset = function () {
	return this.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.trim()
}

// CONVERTIR FECHAS
export const parseDate: (date: unknown) => Date = (date: unknown) => {
	if (date && typeof date === 'object') {
		// @ts-ignore
		if ('toDate' in date) return date.toDate()
		else return date
	}
}

// STRING DE FECHA
export const answerStringDate = (date: Date) => {
	return `${parseDate(date).toLocaleDateString('en-GB')}, ${parseDate(date).toLocaleTimeString(
		'en-US'
	)}`
}

// CORTAR DE INTERFAZ
export function extractFormComponent(original: FormContainerProps) {
	// COPIAR
	const copy = { ...original }
	const keys: Array<keyof FormContainerProps> = [
		'onChangePersonalOptions',
		'personalOptions',
		'productsList',
		'formValues',
		'onRequired',
		'onDates',
		'onChange',
		'onDelete',
		'onCopy',
		'onFile',
		'active',
		'range',
		'badge',
	]

	// BORRAR
	keys.forEach((prop: keyof FormContainerProps) => delete copy[prop])

	// RETORNAR
	return copy
}

// SHARE
export const shareLink = (
	ev: React.ChangeEvent | React.MouseEvent,
	title: string,
	text: string
) => {
	// VERIFICAR SI ESTA DISPONIBLE LA API
	if (navigator.share) {
		// EVITAR LINK
		ev.preventDefault()

		// COMPARTIR
		navigator
			.share({
				title,
				text,
				url: window.location.href,
			})
			.then(() => window.hideAlert())
			.catch(() => window.hideAlert())
	}
}

// COPIAR AL PORTAPAPELES
export const copyToClipboard = (
	e: React.ChangeEvent | React.MouseEvent,
	title: string,
	text: string,
	customElements?: JSX.Element,
	str?: string
) => {
	// EVITAR LINK
	if (e.preventDefault) e.preventDefault()

	// COPIAR
	if (navigator.clipboard && navigator.clipboard.writeText)
		navigator.clipboard.writeText(str || window.location.href).then(() =>
			window.Alert({
				title,
				body: text,
				type: 'confirm',
				customElements,
			})
		)
}

// GENERAR CÓDIGO QR
export const getQRCode: (url: string) => Promise<string> = (url: string) =>
	new Promise((resolve, reject) => {
		import('qrcode').then((qrCode) => {
			const qr = qrCode.default
			qr.toDataURL(url, (err, url: string) => {
				if (err) reject(err)
				else resolve(url)
			})
		})
	})

// DESCARGAR QR
export const downloadQR = (dataURL: string, filename: string) => {
	// CREAR ANCHOR
	let a = document.createElement('a')
	a.href = dataURL

	// ABRIR
	a.setAttribute('download', filename)
	a.click()
}

// OPEN NEW TAB
export const openNewWindow = (url: string) => {
	// CREAR ANCHOR
	let a = document.createElement('a')
	a.href = url

	// ABRIR
	a.setAttribute('target', '_blank')
	a.click()
}

// OBTENER DIFERENCIA EN ARRAY
export const getFormsDifference = (first: Form[], second: Form[]) => {
	// OBTENER IDS
	const firstIds: string[] = first.map((form: Form) => form.url)
	const secondIds: string[] = second.map((form: Form) => form.url)

	// FILTRAR IDS
	const formsUnion: Form[] = first.concat(second)
	const filteredIds: string[] = firstIds
		.concat(secondIds)
		.filter((item) => !firstIds.includes(item) || !secondIds.includes(item))

	// DEVOLVER FORMULARIOS
	return filteredIds
		.map((id: string) => formsUnion.find((form: Form) => form.url === id))
		.filter((form: Form | undefined) => form !== undefined) as Form[]
}

// OBTENER DIFERENCIAS DE RESPUESTAS
export const getAnswersDifference = (
	first: (FormAnswer | undefined)[],
	second: (FormAnswer | undefined)[],
	forms: Form[]
) => {
	// OBTENER IDS
	const firstLengths: number[] = first.map((answers: FormAnswer | undefined) =>
		answers ? answers?.data.length : -1
	)
	const secondLengths: number[] = second.map((answers: FormAnswer | undefined) =>
		answers ? answers?.data.length : -1
	)

	// FILTRAR IDS
	const formsI: FormInterface = { forms: [], answers: [] }
	secondLengths
		.map((item: number, index: number) => firstLengths[index] !== item)
		.forEach((changedForm: boolean, index: number) => {
			if (changedForm) {
				formsI.forms.push(forms[index])
				if (second[index]) formsI.answers.push(second[index]!)
			} else return undefined
		})

	// RETORNAR
	return formsI
}

// OBTENER COLORES DE FONDO
export const splitBackgroundColors: (background: string) => [string, string, string] = (
	background: string
) => {
	if ((background || '').startsWith('transparent linear-gradient')) {
		const firstColor: string = background.slice(36, 43)
		const secondColor: string = background.slice(48, 55)
		const degrees: string = background.slice(28, 31)
		return [firstColor, secondColor, degrees]
	} else return ['#346898', '#511F73', '042']
}

// OBTENER HORAS EN SEGUNDOS
export const hoursToSeconds = (date: Date | null) => {
	if (date) {
		const seconds = date.getHours() * 60 * 60 + date.getMinutes() * 60 + date.getSeconds()
		return seconds
	} else return 0
}

//  HORA A STRING
export const hourToString = (date: Date | null | string | number) => {
	if (date && typeof date !== 'string' && typeof date !== 'number') {
		return parseDate(date).toLocaleTimeString('en-US', {
			hour: '2-digit',
			minute: '2-digit',
		})
	} else return ''
}

// TEMA
export const generateTheme = (defColors: string[]) =>
	createMuiTheme({
		typography: {
			button: {
				textTransform: 'none',
			},
			fontFamily: 'Orkney',
		},
		overrides: {
			MuiPaper: {
				rounded: {
					borderRadius: '10px',
				},
				root: {
					borderRadius: '10px',
				},
			},
			MuiPickersModal: {
				dialogRootWider: {
					minWidth: '340px',
				},
			},
			// @ts-ignore
			MuiPickersBasePicker: {
				pickerView: {
					minWidth: '340px',
				},
			},
		},
		palette: {
			primary: {
				main: defColors[0],
			},
			secondary: {
				main: defColors[1],
			},
			info: {
				main: defColors[1],
			},
		},
	})

// ENVIAR CORREO ELECTRÓNICO
export const sendMail = async (html: string, subject: string, email?: string | string[]) => {
	// QUERY STRING
	const sendEmail = await getCallable('sendEmail')

	// ENVIAR CORREO
	return await sendEmail({
		email,
		subject,
		content: html,
	})
}

// REMOVER ESPACIOS
const slugify = str => {
  const map = {
    '-' : ' ',
    '-' : '_',
    'a' : 'á|à|ã|â|ä|À|Á|Ã|Â|Ä',
    'e' : 'é|è|ê|ë|É|È|Ê|Ë',
    'i' : 'í|ì|î|ï|Í|Ì|Î|Ï',
    'o' : 'ó|ò|ô|õ|ö|Ó|Ò|Ô|Õ|Ö',
    'u' : 'ú|ù|û|ü|Ú|Ù|Û|Ü',
    'c' : 'ç|Ç',
    'n' : 'ñ|Ñ'
  };

  for (var pattern in map) {
    str = str.replace(new RegExp(map[pattern], 'g'), pattern);
  }

  return str;
}

export const stringToUrl = (url: string) => {
	const acutes = slugify(url)
	return url.replace(/[^\w\s]/gi, '').replace(/ /g, '_')
}

// IMPRIMIR PAGINA
export const printHTML = (html: string) => {
	// VENTANA
	let customWindow = window.open('', 'PRINT')

	// ESCRIBIR
	customWindow?.document.write(html)

	// CERRAR
	customWindow?.document.close()
	customWindow?.focus()

	// IMPRIMIR
	customWindow?.print()
	customWindow?.close()
}

// ORDENAR RESPUESTAS
export const orderAnswers = (components: FormComponent[], formData: FormAnswerItemContainer) => {
	// CREAR TEXTO
	const data = { ...formData }
	let multiIndex: number = 0
	let orderedAnswers: OrderedAnswer[] = []
	const dataKeys: string[] = Object.keys(data)

	// RECORRER
	components.forEach((component: FormComponent, index: number) => {
		// COMPONENTE
		const componentKey: string = `${component.name}_${component.id}`

		// BUSCAR
		if (component.name === 'multiple') multiIndex = index
		dataKeys.forEach((key: string) => {
			if (componentKey === key) {
				const answer: FormAnswerItem = data[key]
				orderedAnswers.push({ answer, key })
			}
		})
	})
	// DATOS PERSONALES
	const personalObj = [
		{ answer: data.personal_name_0, key: 'personal_name_0' },
		{ answer: data.personal_phone_0, key: 'personal_phone_0' },
		{ answer: data.personal_email_0, key: 'personal_email_0' },
		{ answer: data.personal_address_0, key: 'personal_address_0' },
		{ answer: data.personal_instructions_0, key: 'personal_instructions_0' },
	].filter((answer) => answer.answer !== undefined) as OrderedAnswer[]

	// AGREGAR DATOS EXTRA
	orderedAnswers.splice(multiIndex, 0, ...personalObj)
	orderedAnswers.push({ answer: data.products_0, key: 'products_0' })

	// DATOS BANCARIOS
	orderedAnswers.push({ answer: data.payMethod, key: 'payMethod' })
	dataKeys.forEach((key: string) => {
		if (key.startsWith('bank_account_')) orderedAnswers.push({ answer: data[key], key })
	})

	// MÉTODOS DE ENVIÓ
	orderedAnswers.push({ answer: data.shippingMethod, key: 'shippingMethod' })

	// CUPONES Y TOTAL
	orderedAnswers.push({ answer: data.coupon, key: 'coupon' })
	orderedAnswers.push({ answer: data.total, key: 'total' })

	// RETORNAR
	const dataAnswers = orderedAnswers
		.filter((answer) => answer.answer !== undefined)
		.flat() as OrderedAnswer[]
	return dataAnswers
}