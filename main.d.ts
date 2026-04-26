export declare function utc(d?: Date): string
export declare function beijing(d?: Date): string
declare const yyyymmdd_hhmmss: {
	utc: typeof utc,
	beijing: typeof beijing
}
export default yyyymmdd_hhmmss