// REACT
import React from 'react'

const LongAnswer: React.FC<FormComponent> = (props: FormComponent) => {
	return (
		<div>
			<textarea id={`long_${props.id}`} />
			<span>Texto de ayuda</span>
		</div>
	)
}

export default LongAnswer
