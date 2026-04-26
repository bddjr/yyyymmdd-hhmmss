export function utc(d = new Date) {
	return d.getUTCFullYear().toString().concat(
		(d.getUTCMonth() + 1).toString().padStart(2, '0'),
		d.getUTCDate().toString().padStart(2, '0'),
		'-',
		d.getUTCHours().toString().padStart(2, '0'),
		d.getUTCMinutes().toString().padStart(2, '0'),
		d.getUTCSeconds().toString().padStart(2, '0'),
	)
}
export function beijing(d = new Date) {
	return utc(new Date(d.getTime() + 28800000))
}
export default { utc, beijing }