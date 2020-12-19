// REACT
import React, { useState, MouseEvent, useEffect } from 'react'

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
import { Add, BorderColor, Category, Close, Create, Delete, HighlightOff } from '@material-ui/icons'
import { Button, Drawer, Menu, MenuItem } from '@material-ui/core'
import { MoreVert } from '@material-ui/icons'
import { getProduct } from 'Utils/Products'

// COMPONENTE
const Index = () => {
	// ESTADO
	const [products, setProducts] = useState<any>([])
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)
	const [closeMenu, setCloseMenu] = useState<any>(null)
	const openCloseMenu = Boolean(closeMenu)

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()

	// ENVIAR A CREATE
	const sendCreate = () => {
		history.push(ROUTES.newProduct)
		setProducts([1, 2])
	}

	// ENVIAR A VISITOR
	const sendVisitor = () => {
		history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))
		setProducts([1, 2])
	}

	useEffect(() => {
		// LISTADO DE PROMESAS
		if (company && company.products) {
			const listPromises = company.products.map((sku: string) => {
				return getProduct(sku)
			})

			Promise.all(listPromises).then((res: (Product | undefined)[]) => {
				const newList = res.filter(
					(product: Product | undefined) => product !== undefined
				) as Product[]
				setProducts(newList)
			})
		}
	}, [company])

	// ABRIR SIDE
	const openDrawerEv = () => setOpenDrawer(true)
	// CERRAR
	const toggleDrawer = () => setOpenDrawer(false)
	// ABRIR MENU
	const openCloseMenuEv = (ev: MouseEvent<HTMLOrSVGElement>) => setCloseMenu(ev.currentTarget)
	// CERRAR
	const closeCloseMenu = () => setCloseMenu(null)

	return (
		<>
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
							onClick={sendVisitor}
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
							onClick={openDrawerEv}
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
						{products.map((product: Product, index: number) => {
							return (
								<tr key={index} className={Styles.row_info}>
									<td>
										<img src={product.picture} alt={product.title} />
									</td>
									<td>{product.title}</td>
									<td>{product.category || 'Sin categoria'}</td>
									<td>Q{product.price}</td>
									<td className={Styles.state}>{product.active ? 'Activo' : 'Desactivado'}</td>
									<td className={Styles.edit}>
										<MoreVert onClick={openCloseMenuEv} />
										<Menu
											keepMounted
											anchorEl={closeMenu}
											open={openCloseMenu}
											onClose={closeCloseMenu}
											id='close-menu'>
											<MenuItem>
												<Create
													style={{ marginRight: '10px', color: '#1AA5BB', fontWeight: 'bold' }}
												/>
												Editar
											</MenuItem>
											<MenuItem>
												<HighlightOff
													style={{ marginRight: '10px', color: 'red', fontWeight: 'bold' }}
												/>
												Eliminar
											</MenuItem>
										</Menu>
									</td>
								</tr>
							)
						})}
					</table>
				</section>
			</div>
			<Drawer anchor='right' open={openDrawer} onClose={toggleDrawer}>
				<div className={Styles.cont_drawer}>
					<div className={Styles.categoris_drawer}>
						<h1>{lang.create_product.categori}</h1>
						<Button
							style={{ borderRadius: '20px', width: '35px', height: '35px' }}
							onClick={toggleDrawer}>
							<Close />
						</Button>
					</div>
					{company?.categories
						? company.categories.map((cat: string, i: number) => {
								return (
									<div key={i} className={Styles.cont_categoris_draw}>
										<div className={Styles.info}>
											<BorderColor />
											{cat}
										</div>
										<Delete />
									</div>
								)
						  })
						: ''}
				</div>
			</Drawer>
		</>
	)
}

export default Index
