// AGREGAR ROLL
export const handleRoleChange = (roleRef: React.MutableRefObject<'admin' | 'user'>) => (
	ev: React.ChangeEvent<{ name?: string | undefined; value: unknown }>
) => {
	const value = ev.target.value as 'admin' | 'user'
	roleRef.current = value
}
