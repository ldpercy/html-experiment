/*
**	url.js
*/


/** SimpleLink
 * @typedef {Object} SimpleLink
 * @property {string}	href
 * @property {string}	text
 */





/* 'breadcrumb' navigation
I don't actually like the name breadcrumb for this kind of thing much.
It has an common-ish meaning, but i think the metaphor is a bit mixed, so will prob rename.
*/


/** getBreadcrumbs
 * @param {URL} url
 * @returns {Array<SimpleLink>}
 */
export function getBreadcrumbs(url) {

	/** @type {Array<SimpleLink>} */
	let result = [];

	let cumulativePath = '';

	let pathArray = splitPathname(url);
	let link;
	let path;


	pathArray.forEach(
		(element, index) => {
			//console.log(element);
			cumulativePath += element;
			path = pathArray.slice(0,index+1).join('');

			/** @type {SimpleLink} */
			link = {
				text	:	element,
				href	:	cumulativePath
			};

			result.push(link);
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