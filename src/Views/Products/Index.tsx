// REACT
import React, { useState } from 'react'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// LENGUAJE
import { useCompany, useStrings } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Index.module.scss'

// MATERIAL UI
import Business from '@material-ui/icons/Business'

// HOOKS
import Visibility from '@material-ui/icons/Visibility'
import { Add, Category } from '@material-ui/icons'

// COMPONENTE
const Index = () => {
	// ESTADO
	const [products, setProducts] = useState<any>([1,2])

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()

	// ENVIAR A VISITOR
	const sendCreate = () => {
		history.push(ROUTES.newProduct.replace(':companyURL', company?.url || ''))
		setProducts([1, 2])
	}

	return (
		<div className={Styles.container}>
			<section className={Styles.header}>
				<div className={Styles.header_info}>
					{!company?.picture ? <Business /> : <img src={company?.picture} alt={company?.name} />}
					<div className={Styles.header_info_text}>
						<h1>{company?.name}</h1>
						<p>{company?.category}</p>
					</div>
					<ButtonFA
						name={lang.form_edit.view_visitor}
						icon={<Visibility />}
						onClick={sendCreate}
						color='#FFFFFF'
						background='#F0F0F01a'
					/>
				</div>
				<div />
			</section>
			<div className={Styles.div_center}>
				<div className={Styles.center_info}>
					<h1>{lang.products.cat_products}</h1>
					<p>{`${products.length} ${lang.products.product_1} ${company?.name}`}</p>
				</div>
				<div className={Styles.cont_buttons}>
					<ButtonFA
						background='#fff'
						color='#1AA5BB'
						name={lang.products.categoris}
						icon={<Category />}
					/>
					<ButtonFA
						background='#1AA5BB'
						color='#fff'
						name={lang.products.new_product}
                        icon={<Add />}
                        onClick={sendCreate}
					/>
				</div>
			</div>
			<section className={Styles.products}>
				<table cellSpacing='0'>
					<thead>
						<tr>
							<th style={{ borderTopLeftRadius: '5px', borderBottomLeftRadius: '5px' }}>#</th>
							<th>{lang.products.title}</th>
							<th>{lang.products.categori}</th>
							<th>{lang.products.price}</th>
							<th>{lang.products.state}</th>
							<th style={{ borderTopRightRadius: '5px', borderBottomRightRadius: '5px' }}>
								{lang.answers.actions}
							</th>
						</tr>
					</thead>
					{products.map((product: any, index: number) => {
						return (
							<tr key={index}>
								<td>{index + 1}</td>
								<td>{product.name || 'pizza'}</td>
								<td>{product.name || 'dona'}</td>
								<td>
									{products.states
										? products.states[index]
											? 'Confirmado'
											: 'Cancelado'
										: 'No leido'}
								</td>
								<td>
									<p>Editar</p>
								</td>
							</tr>
						)
					})}
				</table>
			</section>
		</div>
	)
}

export default Index
