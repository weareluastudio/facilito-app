// eslint-disable @typescript-eslint/no-unused-expressions
// TOOLS
import { En } from 'Env/Strings'
import { getCollection } from './DB'
import { getCallable } from './Functions'
import { sendMail, orderAnswers } from './Tools'

// LEER FORMULARIO
const getFormDoc = async (companyID: string, formID: string) => {
	// LEER
	const businessCol = await getCollection('business')
	const formDoc = businessCol.doc(companyID).collection('forms').doc(formID)
	return formDoc
}

// GUARDAR FORMULARIO
const saveFormSchema = async (companyID: string, form: Partial<Form>) => {
	if (form.id) {
		// LEER
		const formDoc = await getFormDoc(companyID, form.id)

		// GUARDAR
		if (formDoc) await formDoc.set(form, { merge: true })
	}
}

export default saveFormSchema

// REMPLAZAR DOC ID
export const replaceFormURL = async (companyID: string, id: string, newUrl: string) => {
	// LEER
	const formsCol = await getFormDoc(companyID, id)

	// AGREGAR NUEVO
	await formsCol.set({ url: newUrl }, { merge: true })
}

// REMPLAZAR URL DE EMPRESA
export const replaceFormCompanyURL = async (companyID: string, companyURL: string) => {
	// COLECCIÓN
	const collection = await getCollection('business')
	const forms = collection.doc(companyID).collection('forms')

	// LEER
	const formDocs = (await forms.get()).docs
	formDocs.forEach((doc) => {
		doc.ref.update({
			company: {
				url: companyURL,
			},
		})
	})
}

// GUARDAR FORMULARIO
export const saveFormSendMethods = async (
	companyID: string,
	id: string,
	answersConnection: ConnectionMethods
) => {
	// LEER
	const formDoc = await getFormDoc(companyID, id)

	// GUARDAR
	await formDoc.set({ answersConnection }, { merge: true })
}

// LEER FORMULARIO
export const readFormSchema = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID, id)
	const form = (await formDoc.get()).data() as Form

	// RETORNAR
	if (form) return form
}

// ESCUCHAR POR FORMULARIOS
export const formsListener = async (
	companyID: string,
	setForms: (forms: FormInterface) => unknown
) => {
	// LEER
	const businessCol = await getCollection('business')
	const formsCol = businessCol.doc(companyID).collection('forms')
	const answersCol = businessCol.doc(companyID).collection('answers')

	// FORMULARIOS
	const formDocs = (await formsCol.get()).docs
	const formSchemas = Object.fromEntries(
		formDocs
			.sort((fDoc, nDoc) => {
				if (fDoc.id < nDoc.id) return -1
				else if (fDoc.id > nDoc.id) return 1
				else return 0
			})
			.map((doc) => [doc.id, doc.data()]) as [string, Form][]
	)

	// LISTENER
	return answersCol.onSnapshot((snap) => {
		// RESPUESTAS
		const totalAnswers = Object.fromEntries(
			snap.docs.map((doc) => [doc.id, doc.data()]) as [string, FormAnswer][]
		)

		// FILTRAR
		let answers: FormAnswer[] = []
		let forms: Form[] = []
		Object.keys(formSchemas).forEach((key: string) => {
			answers.push(totalAnswers[key])
			forms.push(formSchemas[key])
		})

		// ENVIAR
		const formInterface: FormInterface = {
			forms,
			answers,
		}

		// ENVIAR
		setForms(formInterface)
	})
}

// PUBLICAR FORMULARIO
export const publishForm = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID, id)

	// GUARDAR
	await formDoc.set({ public: true }, { merge: true })
}

// ANULAR PUBLICACIÓN FORMULARIO
export const unPublishForm = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID, id)

	// GUARDAR
	await formDoc.set({ public: false }, { merge: true })
}

// BUSCAR ID POR URL
export const findFormByURL = async (companyUrl: string, url: string) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/firestore')

	// DATABASE
	const db = frb.default.firestore()

	// COLECCIÓN
	const collection = db
		.collectionGroup('forms')
		.where('url', '==', url)
		.where('company.url', '==', companyUrl)
		.limit(1)
	const docs = (await collection.get()).docs
	const companyId = docs.map((doc) => doc.ref.parent.parent?.id) as string[]
	const forms = docs.map((doc) => doc.data()) as Form[]
	const response = [companyId[0], forms[0]] as [string, Form]

	// RETORNAR
	return response
}

// ENVIAR MENSAJE A WHATSAPP
export const sendAnswersToWhatsapp = async (
	data: FormAnswerItemContainer,
	companyName: string,
	formTitle: string,
	components: FormComponent[],
	lang: En,
	phone?: number
) => {
	// CREAR TEXTO
	let orderAnswersData: OrderedAnswer[] = orderAnswers(components, data)
	const now = new Date()

	// FECHA
	const ansDate: string = `📅 ${lang.form.date} ${now.toLocaleDateString(
		'en-GB'
	)}, ${now.toLocaleTimeString('en-US')}`


	let firstTransferTitle: boolean = true
	const stringAns: string =
		`*${companyName}*\n\n📝 ${lang.form.submitTitle}${formTitle}\n${ansDate}\n${'-'.repeat(
			ansDate.length + 3
		)}\n` +
		orderAnswersData
			.map((reqAnswer: OrderedAnswer) => {
				const isBankAccountName: boolean = reqAnswer.key.startsWith('bank_account_name')
				const isBankAccountBankName: boolean = reqAnswer.key.startsWith('bank_account_bank')
				const ansText: string = `${
					isBankAccountName ? (firstTransferTitle ? `${lang.form.bankTransfer}\n\n` : '') : ''
				} *${reqAnswer.answer.quest}*:\n${reqAnswer.answer.answer}${
					reqAnswer.key.startsWith('bank_account_') ? (isBankAccountBankName ? '\n' : '') : '\n'
				}`

				// IMPEDIR TEXTO DE BANCO
				if (isBankAccountName) firstTransferTitle = false
				return ansText
			})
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

// ENVIAR RESPUESTA COMO PUSH
export const senPushNotification = async (pushData: PushData) => {
	const sendPush = await getCallable('sendPush')
	return sendPush(pushData)
}

// ENVIAR MENSAJE A CORREO
export const sendAnswersToEmail = async (
	data: FormAnswerItemContainer,
	companyName: string,
	formTitle: string,
	components: FormComponent[],
	lang: En,
	email?: string[]
) => {
	// CREAR TEXTO
	let orderAnswersData: OrderedAnswer[] = orderAnswers(components, data)
	const now = new Date()

	// FECHA
	const ansDate: string = `📅 ${lang.form.date} ${now.toLocaleDateString(
		'en-GB'
	)}, ${now.toLocaleTimeString('en-US')}`

	// STRINGS

	let firstTransferTitle: boolean = true
	const stringAns: string =
		`<h1>${companyName}</h1><h2>📝 ${lang.form.submitTitle}${formTitle}</h2><h3>${ansDate}</h3><hr/>` +
		orderAnswersData
			.map((reqAnswer: OrderedAnswer) => {
				const isBankAccountName: boolean = reqAnswer.key.startsWith('bank_account_name')
				const answer = reqAnswer.answer.answer
				if (typeof answer === 'string') {
					const ansText: string = `<p>${
						isBankAccountName
							? firstTransferTitle
								? `<p>${lang.form.bankTransfer}</p><br/><br/>`
								: ''
							: ''
					}<strong>${reqAnswer.answer.quest}</strong>:<br/>${reqAnswer.answer.answer
						.toString()
						.replace(/\n/g, '<br/>')
						.replace(/\s\s\s\s\+\s/g, '&nbsp;&nbsp;&nbsp;&nbsp;+&nbsp;')}</p>\n`

					// IMPEDIR TEXTO DE BANCO
					if (isBankAccountName) firstTransferTitle = false
					return ansText
				} else return ''
			})
			.join('\n')

	// ENVIAR CORREO
	sendMail(stringAns, lang.form.submitSubject, email)
}

// BORRAR FORMULARIO
export const deleteForm = async (companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID, id)

	// BORRAR
	if (formDoc) return formDoc.delete()
}

// BORRAR FORMULARIO DE STORAGE
export const deleteFormFromStorage = async (companyID: string, id: string) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/storage')

	// STORAGE
	const str = frb.default.storage()
	const refName: string = `/${companyID}/forms/${id}`
	const ref = str.ref(refName)

	// LISTA
	const list = await ref.listAll()
	const deleteReq = list.items.map(async (list: firebase.default.storage.Reference) =>
		list.delete()
	)

	// BORRAR
	await Promise.all(deleteReq)
}

// CAMBIAR RESERVACIONES
export const changeReservations = async (dateKeys: string[], companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID, id)
	const currentForm = (await formDoc.get()).data() as Form

	if (currentForm) {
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
		await formDoc.set(currentForm)
	}
}

// CAMBIAR CANTIDAD DE CUPONES
export const changeCouponsCount = async (couponCodes: string[], companyID: string, id: string) => {
	// LEER
	const formDoc = await getFormDoc(companyID, id)
	const currentForm = (await formDoc.get()).data() as Form

	if (currentForm) {
		// CAMBIAR CUPONES
		currentForm.components.forEach((component: BlockComponent, compIndex: number) => {
			component.coupons?.forEach((coupon: Coupon, coupIndex: number) => {
				couponCodes.forEach((code: string) => {
					if (coupon.id.trim().toUpperCase() === code.toUpperCase()) {
						if (
							currentForm.components[compIndex].coupons &&
							// @ts-ignore
							currentForm.components[compIndex].coupons[coupIndex]
						)
							// @ts-ignore
							currentForm.components[compIndex].coupons[coupIndex].count =
								// @ts-ignore
								(currentForm.components[compIndex].coupons[coupIndex].count || 1) - 1
					}
				})
			})
		})

		// ASIGNAR
		return formDoc.set(currentForm)
	}
}

// TRAER FORMS PARA TEMPLATES
export const readTemplates = async () => {
	// LEER
	const businessCol = await getCollection('business')
	const formDoc = businessCol.doc('plantillasfacilito').collection('forms')
	const form = (await formDoc.get()).docs.map((doc) => doc.data()) as { [id: string]: Form }[]

	return form
}

// LEER FORMULARIO EN TIEMPO REAL
export const readFormRealTimeByURL = async (
	companyURL: string,
	formURL: string,
	res: (val: [Form, string]) => unknown
) => {
	// FIREBASE
	const frb = await import('Keys/Firebase')
	await import('firebase/firestore')

	// DATABASE
	const db = frb.default.firestore()

	// COLECCIÓN
	const collection = db
		.collectionGroup('forms')
		.where('url', '==', formURL)
		.where('company.url', '==', companyURL)
		.limit(1)
	const docs = (await collection.get()).docs
	const companyId = docs.map((doc) => doc.ref.parent.parent?.id) as string[]
	const forms = docs.map((doc) => doc.ref)
	if (forms && forms[0]) {
		return forms[0].onSnapshot((snap) => {
			const data = snap.data() as Form
			res([data, companyId[0]])
		})
	} else {
		return () => {}
	}
}
