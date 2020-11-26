// REACT
import React from 'react'

// COMPONENTES
import ShortAnswer from 'FormComponents/ShortAnswer'
import LongAnswer from 'FormComponents/LongAnswer'

interface FormContainerProps extends BlockComponent {
	onDelete: () => any
}

interface FormContainerMediaProps extends MediaComponent {
	onDelete: () => any
}

const FormComponent: React.FC<FormContainerProps | FormContainerMediaProps> = (
	props: FormContainerProps | FormContainerMediaProps
) => {
	switch (props.name) {
		case 'short':
			return <ShortAnswer {...props} />
		case 'long':
			return <LongAnswer {...props} />
		default:
			return <ShortAnswer {...props} />
	}
}

export default FormComponent
