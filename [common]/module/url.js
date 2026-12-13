/*
**	url.js
*/




/** getBreadcrumbs
 * @param {URL} url
 * @returns {Map<string,string>}
 */
export function getBreadcrumbs(url) {


	let result = new Map();

	let cumulativePath = '';

	let pathArray = splitPathname(url);


	pathArray.forEach(
		(element, index) => {
			console.log(element);
			cumulativePath += element;
			let path = pathArray.slice(0,index+1).join('');
			result.set(element, path);
		}
	);

	return result;
}/* getBreadcrumbs */







/** splitPathname
 * Splits up the URL.pathname string into directories and a final filename
 * eg ['/','dir/','subdir/','resource.html']
 *
 * @param {URL} url
 * @returns {Array<string>}
 */
export function splitPathname(url) {
	let result = [];

	let normalisedPath	= url.pathname.replaceAll(/\/+/g,'/');	// fix any double slashes for now, though need to verify whether these ever have any meaning in a path

	let remainingPath = normalisedPath;
	let slashPosition = undefined;

	while (remainingPath.length) {

		slashPosition = remainingPath.indexOf('/');
		if (slashPosition !== -1) {
			result.push(remainingPath.slice(0,slashPosition + 1));
			remainingPath = remainingPath.slice(slashPosition + 1);
		}
		else {
			result.push(remainingPath);
			remainingPath = ''
		}
	}

	return result;
}/* splitPathname */