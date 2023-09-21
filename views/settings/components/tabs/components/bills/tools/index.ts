/**
 * Cambiar y guardar
 * @param {React.ChangeEvent<HTMLInputElement>} ev
 * @param {React.MutableRefObject<Business | null>} businessRef
 */
const onChangeInput = (
	ev: React.ChangeEvent<HTMLInputElement>,
	businessRef: React.MutableRefObject<Business | null>
): void => {
	const { name, value } = ev.target
	if (businessRef.current) businessRef.current[name] = value
}

export default onChangeInput
