const rolesValue: string[] = ['admin', 'editor', 'user']
export const rolesMapped = (roles: string[]) =>
	roles.map((role: string, index: number) => ({ name: role, value: rolesValue[index] }))
