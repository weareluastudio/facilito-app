import Header from 'components/header'
import View from 'components/view'
// CONTEXTOS
import FormsContext from 'context/forms'
import useDefaultFilter from 'hooks/filters'
import { useForm } from 'hooks/forms'
// STRINGS
import useStrings from 'hooks/lang'
// REACT
import React, { useContext, useState } from 'react'
import { changeFilter } from 'utils/tools'

import AnswersList from './components/answersList'
// NEXT
import DownloadAnswers from './components/download'
import Info from './components/info'
import { useFilters } from './hooks'
// HOOKS
import { updateLocalAnswerState } from './tools'

interface AnswersProps {
	formID: string
}
const Answers: React.FC<AnswersProps> = ({ formID }) => {
	// STRINGS
	const { $ } = useStrings()

	// TIENDAS
	const formsCtx = useContext(FormsContext)

	// RESPUESTAS
	const [answers, setAnswers] = useState<FormAnswerSelf[]>([])

	// FILTROS
	const [filter, setFilter] = useState<string>('iza')

	// TIENDAS
	const currentForm: Form | undefined = useForm(formID, formsCtx.forms.forms)

	// ASIGNAR FILTRO
	const changeFilterEv = (newFilter: string) => changeFilter('answers-filter', newFilter, setFilter)

	// CAMBIAR ESTADO DE RESPUESTAS
	const updateAnswerState = (index: number, newState: number) =>
		updateLocalAnswerState(index, newState, setAnswers)

	// CAMBIAR FILTROS
	useFilters(filter, formID, formsCtx.forms, setAnswers)

	// FILTRO INICIAL
	useDefaultFilter('answers-filter', 'iza', setFilter)

	return (
		<View>
			<Header customDescription={`${answers.length || 0} ${$`respuesta(s) creadas`}`}>
				<DownloadAnswers answers={answers} currentForm={currentForm} />
			</Header>

			<Info formID={formID} />

			<AnswersList
				filter={filter}
				formID={formID}
				answers={answers}
				setFilter={changeFilterEv}
				updateAnswerState={updateAnswerState}
				tracking={currentForm?.tracking || []}
				components={currentForm?.components || []}
			/>
		</View>
	)
}

export default Answers
