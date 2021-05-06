// REACT
import Button from '@material-ui/core/Button'
import ButtonGroup from '@material-ui/core/ButtonGroup'
import React, { useState } from 'react'
import Styles from '../ProductCard.module.scss'

interface CounterProps {
	max: number
	showCaseMode?: boolean
	onChangeVal?: (value: number) => any
}

const Counter = (props: CounterProps) => {
	const [productsCounter, setProductsCounter] = useState<number>(0)

	// AGREGAR A CONTADOR
	const handleProductCounter = (add: number) => () => {
		const added: number = Math.min(Math.max(0, productsCounter + add), props.max) || 0
		setProductsCounter(added)
		props.onChangeVal && props.onChangeVal(added)
	}

	return (
		<ButtonGroup
			disabled={props.showCaseMode}
			className={Styles.productCounter}
			color='primary'
			aria-label='primary button group'>
			<Button variant='contained' onClick={handleProductCounter(-1)}>
				-
			</Button>
			<Button>{productsCounter}</Button>
			<Button variant='contained' onClick={handleProductCounter(1)}>
				+
			</Button>
		</ButtonGroup>
	)
}

export default Counter
