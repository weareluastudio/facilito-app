// REACT
import React, { useState, useEffect, useRef, MutableRefObject } from 'react'

// COMPONENTES
import ButtonFA from 'Components/ButtonFacilito/ButtonFacilito'
import InputForm from 'Components/InputForm/InputForm'
import TextareaForm from 'Components/InputForm/TextareaForm'
import SelectForm from 'Components/InputForm/SelectForm'

// MATERIAL UI
import Business from '@material-ui/icons/Business'
import { Add, Clear, Delete, KeyboardBackspace, Save } from '@material-ui/icons'
import { Switch } from '@material-ui/core'
import { Image } from '@material-ui/icons'

// UTILS
import savePicture from 'Utils/Storage'
import { saveProduct } from 'Utils/Products'
import { addBusinessCategory, addBusinessProducts } from 'Utils/Business'

// LENGUAJE
import { useBadge, useCompany, useStrings } from 'Hooks/Context'

// HISTORY
import { useHistory } from 'react-router-dom'

// RUTAS
import ROUTES from 'Env/Routes'

// ESTILOS
import Styles from './Create.module.scss'

// HOOKS
import { useSetCompanyCtx } from 'Hooks/Context'
import { getProduct } from 'Utils/Products'

// COMPONENTE
const Create = () => {
	// ESTADO
	const [producto, setProducto] = useState<Product>({
		sku: '',
		title: '',
		description: '',
		category: '',
		picture: [],
		price: 0,
		isPromo: false,
		unit: 1,
		unitName: '',
		count: 0,
		stockOption: 'inf',
		active: true,
		featured: false,
	})
	const [category, setCategory] = useState<boolean>(false)
	const [categoryName, setCategoryName] = useState<any>({ value: '' })
	const [images, setImages] = useState<string[]>([])
	const [stock, setStock] = useState<string>('inf')
	const [categories, setCategories] = useState<string[]>([])
	const [extras, setExtras] = useState<Extra[]>([])
	const [backgroundProfile, setBackgroundProfile] = useState<BackgroundProfile>({
		background:
			'transparent linear-gradient(78deg, #346898 0%, #511f73 100%) 0% 0% no-repeat padding-box',
	})

	// REFERENCIAS
	const loading: MutableRefObject<boolean> = useRef(false)

	// LENGUAJE, HISTORY, EMPRESA
	const lang = useStrings()
	const history = useHistory()
	const company = useCompany()
	const setCompany = useSetCompanyCtx()
	const badge = useBadge()

	const [valueCategory, setValueCategory] = useState<string>(categories[0])

	useEffect(() => {
		if (company && company.categories) {
			setCategories((state) => {
				const catTmp: string[] = company.categories!.concat(['*Sin categoria']).reverse()
				state = catTmp
				return state
			})
		}
	}, [company])

	useEffect(() => {
		const config: BackgroundProfile = {}
		if (company) {
			// transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box
			if (
				(company.background || company.background === 'none') &&
				company.backgroundImage &&
				company.backgroundImage !== 'none'
			) {
				config.backgroundImage = `url(${company.backgroundImage})`
				config.backgroundSize = 'cover'
			} else if (
				company.background &&
				(company.background !== 'none' ||
					(company.backgroundImage && company.backgroundImage === 'none'))
			) {
				config.background = company.background
			} else {
				config.background =
					'transparent linear-gradient(082deg, #004f99 0%, #ce00d1 100%) 0% 0% no-repeat padding-box'
			}
			setBackgroundProfile({ ...config })
		}

		let time: any = null
		if (loading.current === true)
			time = setTimeout(() => {
				history.push(ROUTES.products)
			}, 500)
		return () => {
			if (time) clearTimeout(time)
		}
	}, [company, history])

	// ENVIAR A VISITOR
	const sendCreate = () => {
		history.push(ROUTES.products)
	}

	// EVALUAR Y SETEAR LOS DATOS A GUARDAR
	const computeProduct = async (value: any, name: string) => {
		let val: any = ''
		if (value === 'inf' || value === 'lim' || value === 'ctn') {
			val = value
		} else {
			val = value.target.value
		}

		switch (name) {
			case 'title':
				setProducto((state: any) => {
					state.title = val
					return state
				})
				break
			case 'descript':
				setProducto((state) => {
					state.description = val
					return state
				})
				break
			case 'category':
				setProducto((state) => {
					state.category = val
					return state
				})
				setValueCategory(val)
				break
			case 'picture':
				const numberFiles: number = value.target.files.length
				if (numberFiles <= 4) {
					const files = value.target.files

					for (let i: number = 0; i < numberFiles; i++) {
						if (company && company.id)
							await savePicture(
								files[i],
								company.id,
								`${producto.sku}_${Math.floor(Math.random() * 4000)}`,
								'products'
							).then((url: string) => {
								const urls: string[] = images
								urls.push(url)
								setImages([...urls])
							})
					}
					setProducto((state) => {
						state.picture = images
						return state
					})
				} else {
					window.Alert({
						title: lang.create_product_messajes.max_img,
						body: lang.create_product_messajes.max_img_body,
						type: 'confirm',
					})
					return
				}
				break
			case 'price':
				setProducto((state) => {
					state.price = parseFloat(val)
					return state
				})
				break
			case 'promoPrice':
				setProducto((state) => {
					state.promoPrice = parseFloat(val)
					return state
				})
				break
			case 'unit':
				setProducto((state) => {
					state.unit = val
					return state
				})
				break
			case 'unitName':
				setProducto((state) => {
					state.unitName = val
					return state
				})
				break
			case 'sku':
				setProducto((state) => {
					state.sku = val
					return state
				})
				break
			case 'count':
				setProducto((state) => {
					state.count = parseInt(val)
					return state
				})
				break
			case 'stockOption':
				if (value === 'inf' || value === 'lim' || value === 'ctn') {
					setStock(val)
					setProducto((state) => {
						state.stockOption = val
						return state
					})
				}
				break
			case 'active':
				setProducto((state) => {
					state.active = val
					return state
				})
				break
			case 'featured':
				setProducto((state) => {
					state.featured = val
					return state
				})
				break
		}
		// console.log(producto)
	}

	// Nueva categoria
	const newCategory = (e: any) => {
		setCategoryName({ value: e.target.value.trim() })
		setValueCategory(e.target.value.trim())
	}

	// SETEAR LA NUEVA CATEGORIA
	const setNewCategory = () => {
		const tmp = categories
		categories.push(categoryName.value)
		setCategories(tmp)
		addBusinessCategory(categoryName.value, company?.id || '')
		window.Alert({
			title: lang.create_product_messajes.cat_succeful,
			body: `${lang.create_product_messajes.cat_succeful1} "${categoryName.value}" ${lang.create_product_messajes.cat_succeful2}`,
			type: 'confirm',
			onConfirm: () => {
				setCategory(false)
				setProducto((state) => {
					state.category = valueCategory
					return state
				})
				const companyTmp: Business | null = company ? { ...company } : null
				companyTmp?.categories?.push(categoryName.value)
				setCompany(companyTmp)
			},
		})
	}

	// QUITAR LA OPCION DE CATEGORIA
	const unsetCategory = () => {
		setCategory(false)
		setCategoryName({ value: '' })
	}

	// Activar categoria
	const activeCategory = () => setCategory(true)

	// CAMBIAR LOS ACTIVOS BOOLEANOS
	const computeActive = (e: any, name: string) => {
		const val: boolean = e.target.checked
		switch (name) {
			case 'isPromo':
				setProducto((state) => {
					state.isPromo = val
					return state
				})
				break
			case 'active':
				setProducto((state) => {
					state.active = val
					return state
				})
				break
			case 'featured':
				setProducto((state) => {
					state.featured = val
					return state
				})
				break
		}
	}

	// GUARDAR EL PRODUCTO
	const saveDataProduct = async () => {
		setProducto((state) => {
			state.extras = extras
			state.picture = images
			return state
		})

		const companyTmp: Business | null = company ? { ...company } : null

		// VALIDAR EL PRODUCTO
		if (producto.title === '' || producto.sku === '') {
			window.Alert({
				title: lang.create_product_messajes.fields[0],
				body: lang.create_product_messajes.fields[1],
				type: 'error',
			})
		} else if (producto.stockOption === 'lim' && producto.count === 0) {
			window.Alert({
				title: lang.create_product_messajes.fields[2],
				body: lang.create_product_messajes.fields[3],
				type: 'error',
			})
		} else if (producto.price === 0) {
			window.Alert({
				title: lang.create_product_messajes.fields[4],
				body: lang.create_product_messajes.fields[5],
				type: 'error',
			})
		} else {
			console.log('Respuesta de productos:', producto)
			const resProduct = await getProduct(producto.sku, company?.id)
			if (resProduct === undefined) {
				window.Alert({
					title: 'Espera...',
					body: 'Espera mientras se guarda el producto.',
					type: 'window',
					fixed: true,
				})
				saveProduct(producto, company?.id).then((id?: string) => {
					if (id)
						addBusinessProducts(id, company?.id || '').then(() => {
							window.Alert({
								title: 'Producto guardado correctamente',
								body: 'Tu producto se guardo exitosamente',
								type: 'confirm',
								onConfirm: () => {
									if (id) {
										if (companyTmp) {
											const products = companyTmp.products || []
											products.push(id)
											companyTmp.products = products
											loading.current = true
											setCompany(companyTmp)
										}
									}
									window.hideAlert()
								},
							})
						})
				})
			} else {
				window.Alert({
					title: 'Error',
					body: 'Ya existe un producto con el mismo SKU',
					type: 'error',
				})
			}
		}
	}

	// AñADIR UN NUEVO EXTRA
	const addNewExtra = () => {
		const extraTMP: Extra = {
			title: '',
			type: 0,
			required: false,
			options: [{ name: '', price: 0 }],
		}
		const ex: Extra[] = extras
		ex.push(extraTMP)
		setExtras([...ex])
		console.log(extras)
	}

	// AñADIR UN NUEVO OPCIONAL A UN EXTRA
	const addNewOptionalExtra = (index: number) => () => {
		const op: ExtraOpcional = { name: '', price: 0 }
		const tmp: Extra[] = extras
		tmp[index].options.push(op)
		setExtras([...tmp])
	}

	// ELIMINAR OPCIONAL DE UN EXTRA
	const deleteOptionalExtra = (key: string, i: number) => () => {
		const tmp = extras
		const opTmp: ExtraOpcional[] = tmp[i].options.filter(function (
			e: ExtraOpcional,
			index: number
		) {
			return `${e.name}_${e.price}_${i}_${index}` !== key
		})
		tmp[i].options = opTmp
		setExtras([...tmp])
	}

	// ELIMINAR UNA EXTRA
	const deleteExtra = (key: string) => () => {
		// @ts-ignore
		const extrasTMP: Extra[] = extras.filter(function (e: Extra, index: number) {
			return `${e.title}_${e.type}_${index}` !== key
		})
		setExtras([...extrasTMP])
		console.log(extrasTMP)
	}

	// COMPUTAR LOS DATOS DEL LOS EXTRAS
	const computeDataExtras = (e: any, type: keyof Extra, key: number) => {
		let val: any = ''
		val = e.target.value

		switch (type) {
			case 'title':
				setExtras((state) => {
					state[key].title = val
					return state
				})
				break
			case 'type':
				const tmpEx = extras.map((ex: Extra, i: number) => {
					if (i === key) ex.type = Number(val)
					return ex
				})
				setExtras([...tmpEx])
				break
			case 'required':
				val = e.target.checked
				setExtras((state) => {
					state[key].required = val
					return state
				})
				break
			case 'cant':
				setExtras((state) => {
					state[key].cant = val
					return state
				})
				break
		}
	}

	// COMPUTAR LOS DATOS DE LOS OPCIONALES EXTRAS
	const computeDataOptional = (e: any, type: 'name' | 'value', key1: number, key2: number) => {
		let val: any = ''
		val = e.target.value

		switch (type) {
			case 'name':
				setExtras((state) => {
					state[key1].options[key2].name = val
					return state
				})
				break
			case 'value':
				setExtras((state) => {
					state[key1].options[key2].price = parseFloat(val)
					return state
				})
				break
		}
	}

	// ELIMINAR UNA IMAGEN
	const deleteImg = (id: string) => () => {
		const imagesTmp: string[] = images.filter(function (img: string, index: number) {
			return `${img}_${index}` !== id
		})
		setImages(imagesTmp)
	}

	return (
		<div className={Styles.container}>
			<section className={Styles.header} style={backgroundProfile}>
				<div className={Styles.header_info}>
					{!company?.picture ? <Business /> : <img src={company?.picture} alt={company?.name} />}
					<div className={Styles.header_info_text}>
						<h1>{lang.create_product.create}</h1>
					</div>
					<ButtonFA
						name={lang.create_product.back}
						icon={<KeyboardBackspace />}
						onClick={sendCreate}
						color='#346898'
						background='#FFFFFF'
						border='3px solid #346898'
					/>
				</div>
				<div />
				<ButtonFA
					name={lang.create_product.save_product}
					icon={<Save />}
					onClick={saveDataProduct}
					color='#346898'
					background='#FFFFFF'
					border='3px solid #346898'
				/>
			</section>

			{/* DIV CENTER */}

			<div className={Styles.div_center}>
				<div className={Styles.div_sections}>
					<div className={Styles.info_product}>
						<InputForm
							name={lang.create_product.title}
							placeholder={lang.create_product.add_title_product}
							onChange={(e: any) => computeProduct(e, 'title')}
						/>
						<TextareaForm
							width='100%'
							name={lang.create_product.description}
							placeholder={lang.create_product.add_dec_product}
							onChange={(e: any) => computeProduct(e, 'descript')}
						/>
						<div className={Styles.cont_input_info}>
							{console.log('categories', categories)}
							<SelectForm
								name={lang.create_product.categori}
								onChange={(e: any) => computeProduct(e, 'category')}
								options={categories.map((category: string) => {
									return { name: category, value: category }
								})}
								defautlValue={categories[0]}
								width='70%'
								value={valueCategory}
							/>
							<ButtonFA
								name={lang.create_product.add}
								background='#1AA5BB'
								color='#fff'
								onClick={activeCategory}
								icon={<Add />}
								className={Styles.button_extra_styles}
							/>
						</div>
						<hr style={{ display: category === false ? 'none' : 'flex' }} />

						{/* AGREGAR CATEGORIA */}
						<div
							className={`${Styles.cont_input_info} ${Styles.cont_input_info_add}`}
							style={{ display: category === false ? 'none' : 'flex' }}>
							<InputForm
								name={lang.create_product.new_categori}
								placeholder={lang.create_product.add_title_cat}
								onChange={(e: any) => newCategory(e)}
								width='70%'
							/>
							<div className={Styles.button_save_category} onClick={setNewCategory}>
								<Save />
							</div>
							<div className={Styles.button_delete_category} onClick={unsetCategory}>
								<Clear />
							</div>
						</div>
					</div>

					{/* EXTRAS */}

					<div className={Styles.cont_extras}>
						<div className={Styles.extra_title}>
							<h3>{lang.create_product.add_extras}</h3>
							<ButtonFA
								name={lang.create_product.add}
								background='#1AA5BB'
								color='#fff'
								onClick={addNewExtra}
								className={Styles.button_extra_styles}
								icon={<Add />}
							/>
						</div>
						{extras?.map((extra: Extra, i: number) => {
							return (
								<div
									className={Styles.cont_extra_complete}
									key={`${extra.title}_${extra.type}_${i}`}>
									<div className={Styles.cont_extra}>
										<InputForm
											name={lang.components.tooltips.title}
											placeholder={lang.create_product.add_title_extra}
											onChange={(e: any) => computeDataExtras(e, 'title', i)}
											width='30%'
											defaultValue={extra.title}
										/>
										<SelectForm
											name={lang.create_product.type_variable}
											onChange={(e: any) => computeDataExtras(e, 'type', i)}
											width='30%'
											defautlValue={extra.type + ''}
											options={[
												{ name: lang.create_product.option_unique, value: 0 },
												{ name: lang.create_product.option_multiple, value: 1 },
												{ name: lang.create_product.cant, value: 2 },
											]}
										/>
										{extra.type === 2 || extra.type === 1 ? (
											<InputForm
												name={lang.create_product.cant}
												placeholder='0'
												onChange={(e: any) => computeDataExtras(e, 'cant', i)}
												width='10%'
												defaultValue={extra.cant}
											/>
										) : (
											''
										)}
										<div className={Styles.extra_required}>
											<p>{lang.components.tooltips.required}</p>
											<Switch
												color='primary'
												onChange={(e: any) => computeDataExtras(e, 'required', i)}
												defaultChecked={extra.required}
											/>
										</div>
										<div className={Styles.extra_buttons}>
											{extra.options.length === 0 ? (
												<Add
													className={`${Styles.button_delete} ${Styles.extra_add}`}
													onClick={addNewOptionalExtra(i)}
												/>
											) : (
												''
											)}
											<Delete
												onClick={deleteExtra(`${extra.title}_${extra.type}_${i}`)}
												className={Styles.button_delete}
											/>
										</div>
									</div>
									<div className={Styles.extra_options}>
										{extra.options.map((option: ExtraOpcional, j: number) => {
											return (
												<div
													className={Styles.option}
													key={`${option.name}_${option.price}_${i}_${j}`}>
													<InputForm
														name={lang.create_product.value}
														placeholder={lang.create_product.name_optional}
														onChange={(e: any) => computeDataOptional(e, 'name', i, j)}
														width='40%'
														defaultValue={option.name}
													/>
													<InputForm
														name={lang.products.price}
														placeholder={lang.products.price}
														onChange={(e: any) => computeDataOptional(e, 'value', i, j)}
														width='30%'
														defaultValue={option.price}
													/>
													<ButtonFA
														background='#1AA5BB'
														color='#fff'
														onClick={addNewOptionalExtra(i)}
														className={Styles.button_extra_styles}
														icon={<Add />}
													/>
													<ButtonFA
														background='red'
														color='#fff'
														onClick={deleteOptionalExtra(
															`${option.name}_${option.price}_${i}_${j}`,
															i
														)}
														className={Styles.button_extra_styles}
														icon={<Delete />}
													/>
												</div>
											)
										})}
									</div>
								</div>
							)
						})}
					</div>
					<div className={Styles.cont_price}>
						<InputForm
							name={lang.create_product.price_product}
							placeholder={`${badge}0.00`}
							onChange={(e: any) => computeProduct(e, 'price')}
							type='number'
							width='38%'
						/>
						<InputForm
							name={lang.create_product.price_promo}
							placeholder={`${badge}0.00`}
							onChange={(e: any) => computeProduct(e, 'promoPrice')}
							type='number'
							width='38%'
						/>
						<div className={Styles.cont_swtich} style={{ width: '20%' }}>
							<Switch
								color='primary'
								onChange={(e: any) => computeActive(e, 'isPromo')}
								defaultChecked={producto.isPromo}
							/>{' '}
							<p>Activar</p>
						</div>
					</div>
					<div className={Styles.cont_united}>
						<SelectForm
							name={lang.create_product.united}
							onChange={(e: any) => computeProduct(e, 'unit')}
							width='20%'
							defautlValue='1'
							margin='0px 0px 15px 0px'
							options={[
								{ name: '1 unidad', value: 1 },
								{ name: '1/2 unidad', value: 0.5 },
								{ name: '1/4 unidad', value: 0.25 },
							]}
						/>
						<InputForm
							name={lang.create_product.united_name}
							placeholder='Kilo'
							onChange={(e: any) => computeProduct(e, 'unitName')}
							width='30%'
						/>
						<InputForm
							name={lang.create_product.SKU}
							placeholder='F6C0045'
							onChange={(e: any) => computeProduct(e, 'sku')}
							width='40%'
						/>
					</div>
					<div className={Styles.cont_stock}>
						<InputForm
							name={lang.create_product.stock}
							placeholder='0.00'
							onChange={(e: any) => computeProduct(e, 'count')}
							width='30%'
							type='number'
						/>
						<div
							className={Styles.stock_select}
							onClick={() => computeProduct('inf', 'stockOption')}
							style={{
								color: stock === 'inf' ? '#fff' : '#000',
								background: stock === 'inf' ? '#511f73' : '#fff',
							}}>
							<p>{lang.create_product.stock_infinite}</p>
						</div>
						<div
							className={Styles.stock_select}
							onClick={() => computeProduct('lim', 'stockOption')}
							style={{
								color: stock === 'lim' ? '#fff' : '#000',
								background: stock === 'lim' ? '#511f73' : '#fff',
							}}>
							<p>{lang.create_product.stock_limited}</p>
						</div>
						<div
							className={Styles.stock_select}
							onClick={() => computeProduct('ctn', 'stockOption')}
							style={{
								color: stock === 'ctn' ? '#fff' : '#000',
								background: stock === 'ctn' ? '#511f73' : '#fff',
							}}>
							<p>{lang.create_product.stock_no}</p>
						</div>
					</div>
				</div>
				<div className={Styles.cont_data}>
					<div className={Styles.picture_product}>
						<div className={Styles.title}>
							<Image />
							{lang.create_product.picture_product}
						</div>
						<div className={Styles.cont_images}>
							{images.length > 0 ? (
								images.map((image: string, index: number) => {
									console.log('images', images)
									return (
										<div
											key={index}
											className={Styles.cont_img_delete}
											style={{
												width:
													images.length === 1
														? '100%'
														: images.length === 2 && (index === 0 || index === 1)
														? '100%'
														: images.length === 3 && index === 0
														? '100%'
														: '48%',
												height: images.length === 1 ? '100%' : '48%',
												borderRadius: '8px',
											}}>
											<Clear
												className={Styles.eliminar_img}
												onClick={deleteImg(`${image}_${index}`)}
											/>
											<img
												src={image}
												alt={`photo_product_${index}`}
												style={{
													width: '100%',
													height: '100%',
													borderRadius: '8px',
												}}
											/>
										</div>
									)
								})
							) : (
								<img
									src='https://www.allianceplast.com/wp-content/uploads/2017/11/no-image.png'
									alt='sin_foto'
									style={{ width: '100%', height: '100%' }}
								/>
							)}
						</div>
						<p>{lang.create_product.recomendate_picture}</p>
						<p>{lang.create_product.size_max}</p>
						<label htmlFor='user_image'>{lang.create_product.replace_picture}</label>
						<input
							type='file'
							accept='image/*'
							multiple={true}
							id='user_image'
							style={{ display: 'none' }}
							onChange={(e: any) => computeProduct(e, 'picture')}
						/>
					</div>
					<div className={Styles.cont_state}>
						<p style={{ fontWeight: 'bold' }}>{lang.create_product.state}</p>
						<div className={Styles.cont_swtich}>
							<Switch
								color='primary'
								onChange={(e: any) => computeActive(e, 'active')}
								defaultChecked={producto.active}
							/>{' '}
							<p>Activo</p>
						</div>
						<p>{lang.create_product.the_products}</p>
						<hr />
						<p style={{ fontWeight: 'bold' }}>{lang.create_product.product_desta}</p>
						<div className={Styles.cont_swtich}>
							<Switch
								color='primary'
								onChange={(e: any) => computeActive(e, 'featured')}
								defaultChecked={producto.featured}
							/>
							<p>Activo</p>
						</div>
						<p>{lang.create_product.the_products_desta}</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Create
