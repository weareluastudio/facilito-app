// TOOLS
import { En } from 'Env/Strings'
import { getCollection } from './DB'
import { getCallable } from './Functions'
import { sendMail } from './Tools'

// LEER FORMULARIO
const getFormDoc = async (companyID: string) => {
	// LEER
	const formsCol = await getCollection('forms')
	const companyDoc = formsCol.doc(companyID)
	return companyDoc
}

// LEER URL
const getFormURL = async (companyID: string, formId: string) => {
	// LEER
	const urlsCol = await getCollection('urls')
	const urlDoc = urlsCol.doc(`${companyID}_${formId}`)
	return urlDoc
}

// GUARDAR FORMULARIO
const saveFormSchema = async (companyID: string, form: Form) => {
	// LEER
	const formDoc = await getFormDoc(companyID)
	if (formDoc) {
		const formData: { [x: string]: FormContainer } = {
			[form.id]: {
				schema: form,
			},
		}

		// GUARDAR
		await formDoc.set(formData, { merge: true })
	}
}

export default saveFormSchema

// GUARDAR FORMULARIO
export const saveFormAnswer = async (companyID: string, id: string, form: any) => {
	// LEER
	const formDoc = await getFormDoc(companyID)
	const formFrb = (await formDoc.get()).data()

	if (formFrb) {
		const formDataContainer: FormContainer = formFrb[id] as FormContainer

		// VALORES POR DEFECTO
		const defAnswers: FormAnswer = { data: [], dates: [], states: [] }
		const answersData = formDataContainer.answers || defAnswers

		// AGREGAR
		answersData.data.push(form)
		answersData.states.push('new')
		answersData.dates.push(new Date())

		// GUARDAR
		await formDoc.set(
			{
				[id]: {
					answers: answersData,
				},
			},
			{ merge: true }
		)
	}
}

// REMPLAZAR DOC ID
export const replaceFormID = async (companyID: string, id: string, newUrl: string) => {
	// LEER
	const formsCol = await getFormDoc(companyID)

	// AGREGAR NUEVO
	await formsCol.set(
		{
			[id]: {
				schema: {
					url: newUrl,
				},
			},
		},
		{ merge: true }
	)
}

// GUARDAR FORMULARIO
export const saveFormSendMethods = async (
	companyID: string,
	id: string,
	answersConnection: ConnectionMethods
) => {
	// LEER
	const formDoc = await getFormDoc(companyID)

	// GUARDAR
	await formDoc.set(
		{
			[id]: {
				schema: {
					answersConnection,
				},
			},
		},
		{ merge: true }
	)
}

// LEER FORMULARIO
export const readFormSchema = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID)
	const formsCol = (await formDoc.get()).data()

	if (formsCol && formsCol[id]) {
		const formData = formsCol[id].schema

		// GUARDAR
		return formData
	}
}

// ESCUCHAR POR FORMULARIOS
export const formsListener = async (companyID: string, setForms: (forms: FormInterface) => any) => {
	// LEER
	const formDoc = await getFormDoc(companyID)

	// LISTENER
	return formDoc.onSnapshot((snap) => {
		const formCol = snap.data()
		if (formCol) {
			const keys: string[] = Object.keys(formCol).sort((docA: string, docB: string) =>
				docA < docB ? -1 : 1
			)
			const formInterface: FormInterface = {
				forms: keys.map((formID: string) => formCol[formID].schema),
				answers: keys.map((formID: string) => formCol[formID].answers),
			}

			// ENVIAR
			setForms(formInterface)
		}
	})
}

// PUBLICAR FORMULARIO
export const publishForm = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID)

	// GUARDAR
	await formDoc.set(
		{
			[id]: {
				schema: {
					public: true,
				},
			},
		},
		{ merge: true }
	)
}

// ANULAR PUBLICACIÓN FORMULARIO
export const unPublishForm = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID)

	// GUARDAR
	await formDoc.set(
		{
			[id]: {
				schema: {
					public: false,
				},
			},
		},
		{ merge: true }
	)
}

// LEER EL FORMULARIO EN TIEMPO REAL
export const answersListener = async (
	companyID: string,
	id: string,
	data: (form: FormAnswer) => any
) => {
	if (companyID.length > 0) {
		// LEER
		const formDoc = await getFormDoc(companyID)

		return formDoc.onSnapshot((snap) => {
			// OBTENER
			const forms = snap.data()

			// ENVIAR
			if (forms) {
				const formAnswers = forms[id].answers as FormAnswer
				data(formAnswers)
			}
		})
	}
}

// ACTUALIZAR RESPUESTA
export const updateAnswerState = async (
	index: number,
	newState: FormAnswerState,
	formID?: string,
	companyID?: string
) => {
	if (companyID && formID) {
		// LEER
		const formDoc = await getFormDoc(companyID)
		const formData = (await formDoc.get()).data() as { [x: string]: FormContainer }

		// ACTUALIZAR ESTADO
		const states = formData[formID].answers?.states || []
		states[index] = newState

		// GUARDAR
		return formDoc.set(formData, { merge: true })
	}
}

// BUSCAR ID POR URL
export const findFormByURL = async (companyID: string, url: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID)
	const forms = (await formDoc.get()).data()
	let tmpForm: Form | undefined

	// RECORRER
	if (forms)
		for (let formKey in forms)
			if (forms[formKey].schema.url === url) tmpForm = forms[formKey].schema

	// RETORNAR
	return tmpForm
}

// ENVIAR MENSAJE A WHATSAPP
export const sendAnswersToWhatsapp = async (
	data: any,
	companyName: string,
	formTitle: string,
	components: FormComponent[],
	lang: En,
	phone?: number
) => {
	// CREAR TEXTO
	let orderAnswersData: FormAnswerItem[] = orderAnswers(components, data)

	const stringAns: string =
		`*${companyName}*\n📝 ${lang.form.submitTitle}${formTitle}\n--------------------\n` +
		orderAnswersData
			.map((reqAnswer: FormAnswerItem) => `*${reqAnswer.quest}*:\n${reqAnswer.answer}\n`)
			.join('\n')

	// QUERY STRING
	const qsI = await import('query-string')
	const qs = qsI.default
	const queryString = qs.stringify({
		text: stringAns,
		phone,
	})

	// RETURN
	return queryString
}

// ORDENAR RESPUESTAS
const orderAnswers = (components: FormComponent[], formData: any) => {
	// CREAR TEXTO
	const data = { ...formData }
	let multiIndex: number = 0
	let orderedAnswers: FormAnswerItem[] = []
	const dataKeys: string[] = Object.keys(data)

	// RECORRER
	components.forEach((component: FormComponent, index: number) => {
		// COMPONENTE
		const componentKey: string = `${component.name}_${component.id}`

		// BUSCAR
		if (component.name === 'multiple') multiIndex = index
		dataKeys.forEach((key: string) => {
			if (componentKey === key) orderedAnswers.push(data[key])
		})
	})
	// DATOS PERSONALES
	const personalObj = [
		data.personal_name_0,
		data.personal_phone_0,
		data.personal_email_0,
		data.personal_address_0,
		data.personal_instructions_0,
	].filter(Boolean) as FormAnswerItem[]

	// AGREGAR DATOS EXTRA
	// @ts-ignore
	orderedAnswers.splice(multiIndex, 0, personalObj)
	orderedAnswers.push(data.total)

	// RETORNAR
	const dataAnswers = orderedAnswers.filter(Boolean).flat() as FormAnswerItem[]
	return dataAnswers
}

// ENVIAR RESPUESTA COMO PUSH
export const senPushNotification = async (pushData: PushData) => {
	const sendPush = await getCallable('sendPush')
	return sendPush(pushData)
}

// ENVIAR MENSAJE A CORREO
export const sendAnswersToEmail = async (
	data: any,
	companyName: string,
	formTitle: string,
	components: FormComponent[],
	lang: En,
	email?: string[]
) => {
	// CREAR TEXTO
	let orderAnswersData: FormAnswerItem[] = orderAnswers(components, data)

	// STRINGS
	const stringAns: string =
		`<h1>${companyName}</h1><h2>📝 ${lang.form.submitTitle}${formTitle}</h2><hr/>` +
		orderAnswersData
			.map((reqAnswer: FormAnswerItem) => {
				const answer = reqAnswer.answer
				if (typeof answer === 'string') {
					return `<p><strong>${reqAnswer.quest}</strong>:<br/>${reqAnswer.answer
						.replace(/\n/g, '<br/>')
						.replace(/\s\s\s\s\+\s/g, '&nbsp;&nbsp;&nbsp;&nbsp;+&nbsp;')}</p>\n`
				} else return ''
			})
			.join('\n')

	// ENVIAR CORREO
	sendMail(stringAns, lang.form.submitSubject, email)
}

// BORRAR FORMULARIO
export const deleteForm = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID)
	const formsCols = (await formDoc.get()).data()

	// BORRAR
	if (formsCols) {
		delete formsCols[id]
		await formDoc.set(formsCols)
	}
}

// BORRAR FORMULARIO DE STORAGE
export const deleteFormFromStorage = async (companyID: string, id: string) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/storage')

	// STORAGE
	const str = frb.default.storage()
	const refName: string = `/${companyID}/forms`
	const ref = str.ref(refName)

	// LISTA
	const list = await ref.listAll()
	const deleteReq = list.items.map(async (list: firebase.default.storage.Reference) => {
		const tmpPath: string = list.fullPath.substr(refName.length)
		if (tmpPath.startsWith(id)) return await list.delete()
		else return null
	})

	// BORRAR
	await Promise.all(deleteReq)
}

// CAMBIAR RESERVACIONES
export const changeReservations = async (dateKeys: string[], companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID)
	const formsCols = (await formDoc.get()).data()

	if (formsCols) {
		const currentForm = formsCols[id].schema as Form

		// CAMBIAR RESERVACIONES
		dateKeys.forEach((key: string) => {
			// INDEX
			let index: number = 0

			// BUSCAR COMPONENTE
			if (currentForm && currentForm.components) {
				const component: BlockComponent | undefined = currentForm.components.find(
					(cp: BlockComponent, cIndex: number) => {
						if (`${cp.name}_${cp.id}` === key) {
							index = cIndex
							return true
						} else return false
					}
				)

				// CAMBIAR
				if (component) {
					component.reservations = (component.reservations || 1) - 1
					currentForm.components[index] = component
				}
			}
		})

		// ASIGNAR
		formsCols[id].schema = currentForm
		await formDoc.set(formsCols)
	}
}

// GUARDAR URL
export const saveUrl = async (company: string, formId: string, url: string) => {
	// ASIGNAR
	const urlDoc = await getFormURL(company, formId)
	const urlData = (await urlDoc.get()).data() as FormUrl

	// AGREGAR
	if (urlData?.url !== url) {
		return urlDoc.set({ url }, { merge: true })
	}
}

// GUARDAR URL
export const deleteUrl = async (company: string, formId: string) => {
	// ASIGNAR
	const urlDoc = await getFormURL(company, formId)

	// AGREGAR
	return urlDoc.delete()
}
