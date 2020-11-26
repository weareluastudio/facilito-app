// REACT
import React from 'react'

// COMPONENTES
import ShortAnswer from 'FormComponents/ShortAnswer'
import LongAnswer from 'FormComponents/LongAnswer'

const FormComponent: React.FC<BlockComponent | MediaComponent> = (
	props: BlockComponent | MediaComponent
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
