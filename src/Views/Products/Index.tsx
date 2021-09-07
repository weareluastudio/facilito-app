// REACT
import React, { useState, useEffect, useRef, ChangeEvent } from 'react'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'

// LENGUAJE
import { useBadge, useCompany, useStrings, useUser } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Index.module.scss'

// MATERIAL UI
import {
	Add,
	BorderColor,
	Cancel,
	Category,
	CheckCircle,
	Close,
	Create,
	Delete,
	HighlightOff,
} from '@material-ui/icons'
import Business from '@material-ui/icons/Business'
import Visibility from '@material-ui/icons/Visibility'
import { Button, Drawer, Menu, MenuItem, TextField } from '@material-ui/core'
import { MoreVert } from '@material-ui/icons'

// REACT WINDOW
import { FixedSizeList as List } from 'react-window'

// HOOKS
import { useSetCompanyCtx } from 'Hooks/Context'

// UTILS
import {
	changeCategoryProducts,
	deleteProduct,
	deleteProductFromStorage,
	getProducts,
} from 'Utils/Products'
import {
	deleteBusinessCategory,
	removeProductBusiness,
	updateBusinessCategories,
} from 'Utils/Business'
import SelectForm from 'Components/InputForm/SelectForm'

const windowWidth = window.innerWidth * 0.87 - 60

const optionsSelect = [
	{ name: 'Todos', value: 0 },
	{ name: 'Nombre A-Z', value: 1 },
	{ name: 'Nombre Z-A', value: 2 },
	{ name: 'Categoria A-Z', value: 3 },
	{ name: 'Categoria Z-A', value: 4 },
]

// COMPONENTE
const Index = () => {
	// ESTADO
	const [products, setProducts] = useState<Product[]>([])
	const [openDrawer, setOpenDrawer] = useState<boolean>(false)
	const [editMenu, setEditMenu] = useState<[boolean, number]>([false, 0])
	const [categories, setCategories] = useState<string[]>([])
	const [stateFilter, setStateFilter] = useState<string | null>(null)

	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
	})

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()
	const badge = useBadge()
	const user = useUser()

	// REFERENCIA
	const list = useRef<HTMLElement | null>(null)
	const refProducts = useRef<Product[]>([])

	// CONTEX COMPANY
	const setCompany = useSetCompanyCtx()

	// ENVIAR A CREATE
	const sendCreate = () => history.push(ROUTES.newProduct)

	// ENVIAR A VISITOR
	const sendVisitor = () => history.push(ROUTES.visitor.replace(':companyURL', company?.url || ''))

	// REFERENCIAS
	const cursorRef: React.RefObject<HTMLDivElement> = useRef(null)

	useEffect(() => {
		const config: BackgroundProfile = {}
		if (company) {
			// transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box
			if (company.background === 'none' && company.backgroundImage) {
				config.backgroundImage = `url(${company.backgroundImage})`
				config.backgroundSize = 'cover'
			} else if (
				company.background &&
				(company.background !== 'none' || company.backgroundImage === 'none')
			) {
				config.background = company.background
			} else {
				config.background =
					'transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box'
			}
			setBackgroundProfile({ ...config })

			// LISTADO DE PROMESAS
			if (company.products) {
				// OBTENER TODOS LOS PRODUCTOS
				getProducts(company.id).then((products?: Product[]) => {
					if (products) {
						setProducts(products)
						refProducts.current = products
					}
				})
			}

			if (company.categories) setCategories([...company.categories])
		}
	}, [company])

	// LocalStorage
	useEffect(() => {
		const local = window.localStorage.getItem('filter')
		let tmp: Product[] = []

		setTimeout(() => {
			if (local !== null) {
				switch (local) {
					case '0':
						setProducts(refProducts.current)
						setStateFilter('0')
						break
					case '1':
						tmp = refProducts.current.sort((a: any, b: any) => {
							if (a.title > b.title) {
								return 1
							}
							if (a.title < b.title) {
								return -1
							}
							return 0
						})
						setProducts([...tmp])
						setStateFilter('1')
						break
					case '2':
						tmp = refProducts.current.sort((a: any, b: any) => {
							if (a.title < b.title) {
								return 1
							}
							if (a.title > b.title) {
								return -1
							}
							return 0
						})
						setProducts([...tmp])
						setStateFilter('2')
						break
					case '3':
						tmp = refProducts.current.sort((a: any, b: any) => {
							if (a.category > b.category) {
								return 1
							}
							if (a.category < b.category) {
								return -1
							}
							return 0
						})
						setProducts([...tmp])
						setStateFilter('3')
						break
					case '4':
						tmp = refProducts.current.sort((a: any, b: any) => {
							if (a.category < b.category) {
								return 1
							}
							if (a.category > b.category) {
								return -1
							}
							return 0
						})
						setProducts([...tmp])
						setStateFilter('4')
						break
				}
			} else {
				setStateFilter('0')
			}
		}, 1000)
	}, [])

	// ABRIR SIDE
	const openDrawerEv = () => setOpenDrawer(true)

	// CERRAR
	const toggleDrawer = () => setOpenDrawer(false)

	// ABRIR MENU
	const openEditMenuEv = (i: number) => (ev: React.MouseEvent<HTMLElement>) => {
		const rect = ev?.currentTarget.getBoundingClientRect()
		if (cursorRef.current) {
			cursorRef.current.style.top = rect.top + 200 + 'px'
			cursorRef.current.style.left = rect.left + 100 + 'px'
		}
		setEditMenu([true, i])
	}

	// CERRAR
	const closeEditMenu = () => setEditMenu([false, 0])

	// FILTRO DE PRODUCTOS
	const changeFilter = (e: any) => {
		const value: number = parseInt(e.target.value)
		let tmp: Product[] = []

		switch (value) {
			case 0:
				setProducts(refProducts.current)
				window.localStorage.setItem('filter', '0')
				break
			case 1:
				tmp = refProducts.current.sort((a: any, b: any) => {
					if (a.title > b.title) {
						return 1
					}
					if (a.title < b.title) {
						return -1
					}
					return 0
				})
				setProducts([...tmp])
				window.localStorage.setItem('filter', '1')
				break
			case 2:
				tmp = refProducts.current.sort((a: any, b: any) => {
					if (a.title < b.title) {
						return 1
					}
					if (a.title > b.title) {
						return -1
					}
					return 0
				})
				setProducts([...tmp])
				window.localStorage.setItem('filter', '2')
				break
			case 3:
				tmp = refProducts.current.sort((a: any, b: any) => {
					if (a.category > b.category) {
						return 1
					}
					if (a.category < b.category) {
						return -1
					}
					return 0
				})
				setProducts([...tmp])
				window.localStorage.setItem('filter', '3')
				break
			case 4:
				tmp = refProducts.current.sort((a: any, b: any) => {
					if (a.category < b.category) {
						return 1
					}
					if (a.category > b.category) {
						return -1
					}
					return 0
				})
				setProducts([...tmp])
				window.localStorage.setItem('filter', '4')
				break
		}
	}

	// EDITAR LA CATEGORIA
	const editCategory = (i: number, id: string) => () => {
		let nameTmp: string = ''
		toggleDrawer()

		window.Alert({
			title: 'Edita la categoria',
			body: 'Renombra tu categoria',
			type: 'confirm',
			onConfirm: () => {
				if (company) {
					const catTMP = categories.map((cat: string, i: number) => {
						if (`${cat}_${i}` === id) {
							updateBusinessCategories(cat, nameTmp, company?.id)
							changeCategoryProducts(cat, nameTmp, company?.id)
							updateCategory(cat, nameTmp)
							return nameTmp
						} else {
							return cat
						}
					})
					setCategories(catTMP)
					window.hideAlert()
				}
			},
			customElements: (
				<TextField
					label='Nombre de tu categoria'
					helperText='texto de ayuda'
					fullWidth={true}
					onChange={(e: any) => (nameTmp = e.target.value)}
				/>
			),
		})

		console.log(i, nameTmp)
	}

	// CAMBIAR CATEGORIA DE PRODUCTOS
	const updateCategory = (oldCat: string, newCat: string) => {
		setProducts((state) =>
			state.map((product) => {
				if (product.category === oldCat) {
					product.category = newCat
					return product
				} else {
					return product
				}
			})
		)
	}

	// ELIMINAR CATEGORIA
	const deleteCategory = (i: number, key: string) => () => {
		if (user?.role === 'admin') {
			window.Alert({
				title: 'Eliminar categoria',
				body: '¿Seguro que quieres eliminar esta categoria?',
				type: 'confirm',
				onConfirm: () => {
					if (company && company.categories) {
						changeCategoryProducts(company.categories[i], '*Sin categoria', company?.id)
						deleteBusinessCategory(company.id, company.categories[i])
						setTimeout(() => {
							setCompany(company)
							const categoriesTMP: string[] = categories.filter(function (
								name: string,
								index: number
							) {
								return `${name}_${index}` !== key
							})
							setCategories([...categoriesTMP])
							const productosAct: Product[] = refProducts.current.map((product: Product) => {
								if (
									company.categories &&
									company.categories[i] &&
									product.category === company.categories[i]
								) {
									product.category = '*Sin categoria'
								}
								return product
							})
							setProducts([...productosAct])
						}, 500)
					}
				},
			})
		} else
			window.Alert({
				title: 'Ocurrió un error',
				body:
					'Solo los administradores de este comercio pueden realizar esta acción, solicita permisos de administrador.',
				type: 'error',
			})
	}

	// EDITAR EL PRODUCTO
	const sendEdit = () => {
		history.push(ROUTES.editProduct.replace(':product', products[editMenu[1]].sku))
	}

	// ELIMINAR PRODUCTO
	const delProduct = () => {
		if (user?.role === 'admin') {
			const productTmp = [...products]

			window.Alert({
				title: '¿Seguro que quieres eliminar este producto?',
				body: 'El producto se eliminara de forma permanente',
				type: 'confirm',
				onConfirm: async () => {
					await deleteProduct(products[editMenu[1]].sku, company?.id)
					await removeProductBusiness(products[editMenu[1]].sku, company?.id)
					await deleteProductFromStorage(products[editMenu[1]].sku, company?.id)
					setProducts(productTmp.filter((pro: Product) => pro.sku !== products[editMenu[1]].sku))
				},
			})
			closeEditMenu()
		} else
			window.Alert({
				title: 'Ocurrió un error',
				body:
					'Solo los administradores de este comercio pueden realizar esta acción, solicita permisos de administrador.',
				type: 'error',
			})
	}

	// BUSCADOR DE PRODUCTOS
	// BUSCAR POR USUARIOS
	const changeSearchProduct = (ev: ChangeEvent<HTMLInputElement>) => {
		// NORMALIZAR ENTRADAS
		const nfd = (str: string) =>
			str
				.toLowerCase()
				.trim()
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '')

		// OBTENER DATOS
		const input: HTMLInputElement = ev.target as HTMLInputElement
		let filterProduct: Product[] = []
		const val: string = input.value

		// FILTRAR POSTS
		filterProduct = refProducts.current.filter((productSearch: Product) => {
			if (
				nfd(productSearch.title).indexOf(nfd(val)) >= 0
				// ||
				// nfd(post.description).indexOf(nfd(val)) >= 0 ||
				// nfd(post.author).indexOf(nfd(val)) >= 0 ||
				// post.tags.some((tag: string) => nfd(tag).includes(nfd(val))) ||
				// nfd(post.title).indexOf(nfd(val)) >= 0 ||
				// nfd(post.url).indexOf(nfd(val)) >= 0
			)
				return true
			else return false
		})

		// ACTUALIZAR ESTADOS
		setProducts([])
		setTimeout(() => {
			setProducts(filterProduct)
		}, 200)
		// setDataUsuarios(filterUser)
	}

	console.log('Products:', products)

	return (
		<>
			<div style={{ pointerEvents: 'none', position: 'absolute' }} ref={cursorRef} />
			<div className={Styles.container}>
				<section className={Styles.header} style={backgroundProfile}>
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
							color='#346898'
							background='#FFFFFF'
							border='3px solid #346898'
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
						<input
							className={Styles.input_search}
							onChange={changeSearchProduct}
							type='text'
							placeholder='Buscar productos'
						/>
						{stateFilter === null ? (
							''
						) : (
							<SelectForm
								name=''
								onChange={(e: any) => changeFilter(e)}
								defautlValue={stateFilter}
								options={optionsSelect}
								width='150px'
							/>
						)}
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
					<ul>
						<li className={Styles.header_table}>
							<p style={{ borderTopLeftRadius: '5px', borderBottomLeftRadius: '5px' }}>#</p>
							<p>{lang.products.title}</p>
							<p>{lang.products.categori}</p>
							<p>{lang.products.price}</p>
							<p>{lang.products.state}</p>
							<p
								style={{
									borderTopRightRadius: '5px',
									borderBottomRightRadius: '5px',
									textAlign: 'right',
								}}>
								{lang.answers.actions}
							</p>
						</li>
						<List
							height={250}
							itemCount={products.length}
							itemSize={50}
							width={windowWidth}
							innerRef={list}>
							{({ index, style }) => {
								const product = products[index]
								return (
									<li style={style} className={Styles.row_info}>
										<img src={product.picture ? product.picture[0] : ''} alt={product.title} />
										<p>{product.title}</p>
										<p>{product.category || 'Sin categoria'}</p>
										<p>
											{badge}
											{product.price}
										</p>
										<p
											className={Styles.state}
											style={{ color: product.active ? '#2ecc71' : 'red' }}>
											{product.active ? <CheckCircle /> : <Cancel />}
											{product.active ? 'Activo' : 'Inactivo'}
										</p>
										<div onClick={openEditMenuEv(index)}>
											<MoreVert />
										</div>
									</li>
								)
							}}
						</List>
					</ul>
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
					<div className={Styles.cont_contegories}>
						{categories.map((cat: string, i: number) => {
							return (
								<div key={`${cat}_${i}`} className={Styles.cont_categoris_draw}>
									<div className={Styles.info}>
										<BorderColor onClick={editCategory(i, `${cat}_${i}`)} />
										{cat}
									</div>
									<Delete onClick={deleteCategory(i, `${cat}_${i}`)} />
								</div>
							)
						})}
					</div>
				</div>
			</Drawer>
			<Menu
				keepMounted
				anchorEl={cursorRef.current}
				open={editMenu[0]}
				onClose={closeEditMenu}
				id='close-menu'
				transformOrigin={{
					vertical: 'top',
					horizontal: 'right',
				}}>
				<MenuItem onClick={sendEdit}>
					<Create style={{ marginRight: '10px', color: '#1AA5BB', fontWeight: 'bold' }} />
					Editar
				</MenuItem>
				<MenuItem onClick={delProduct}>
					<HighlightOff style={{ marginRight: '10px', color: 'red', fontWeight: 'bold' }} />
					Eliminar
				</MenuItem>
			</Menu>
		</>
	)
}

export default Index
