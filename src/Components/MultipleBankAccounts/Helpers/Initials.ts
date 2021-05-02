// TIPOS DE CUENTAS
export const accountTypes: string[] = ['Monetaria', 'Ahorro', 'Empresarial']
export const accountTypesMapped = accountTypes.map((category: string) => ({
	name: category,
	value: category,
}))

// VALORES POR DEFECTO
export const defBankAccount: CompanyBankAccount = {
	typeAccount: '',
	nameAccount: '',
	noAccount: '',
	bank: '',
}
