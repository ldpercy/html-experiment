/*
**	api.js
*/


import stylesheet from "./$abcd.css" with { type: 'css' };
/*
This *does* work, but is throwing up typecheck/syntax errors at the moment:

>	Cannot find module './api.css'. Did you mean to set the 'moduleResolution' option to 'nodenext', or to add aliases to the 'paths' option?ts(2792)
>	with statement needs parentheses around expressionquick-lint-jsE0089


I don't think this is my code - might be a problem with quick-lint or vscode's ts typchecking?


Chrome is giving a different error:

	js-import.html:1 @import rules are not allowed here. See https://github.com/WICG/construct-stylesheets/issues/119#issuecomment-588352418.


*/





console.log(stylesheet);
console.log(stylesheet.cssRules[0].style[0]);	// The only references i can find to custom vars are in _numbered_ styles , but they don't include the value???


console.log(stylesheet.cssRules[0].style.getPropertyValue('--org-colour'));
// BINGO - that's how you do it





/*
Reading css vars this way doesn't seem to work though

	0: "--org-colour"

	js-import.js:12 --org-colour

Can't get the value out?

*/



/*
There might be other ways to achieve what I'm trying here anyway...?


So I think to get the project colour for the HTML app i'll need a CSS import, static or dynamic, and if organised properly read it like:

	import stylesheet from "../index.css" with { type: 'css' };				// static
	await stylesheet = import("./index.css", { with: { type: "css" }});		// dynamic

	this.projectColour = stylesheet.cssRules[0].style.getPropertyValue('--project-colour')

*/


export async function importStyleSheet(path) {
	const importedStyleSheet = await import(path, { with: { type: "css" }});

	//const asdf = await import("", { with: { type: "css" }});

	console.log('importedStyleSheet:', importedStyleSheet);
}



/* constructStyleSheet

Think i was mistaken here - i thought you could use a stylesheet constructor to load an existing stylesheet, but i think I read it wrong.

*/
export async function constructStyleSheet(path) {

	const asdf = (await import(path, { with: { type: "css" }}));

	//const asdf = await import("", { with: { type: "css" }});

	console.log('asdf',asdf);

}



export async function adoptStyleSheet(path) {

	const importedStyleSheet = (await import(path, { with: { type: "css" }})).default;

	console.log('importedStyleSheet:', importedStyleSheet);

	document.adoptedStyleSheets.push(importedStyleSheet);


	console.log('adoptedStyleSheets:',document.adoptedStyleSheets);

	console.log('--stylesheet-name:', document.adoptedStyleSheets[0].cssRules[0].style.getPropertyValue('--stylesheet-name'));


	//.style.getPropertyValue('--stylesheet-name')

	//
	// Uncaught (in promise) TypeError: ObservableArray SetIndexedValue: Element in ObservableArray backing list does not implement interface CSSStyleSheet.


}