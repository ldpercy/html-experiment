CSS api
=======





Methods
-------

	window.getComputedStyle(someElement)




	someElement.style.setProperty('--stroke-width', strokeWidth);




Dynamic load
------------

A few different techniques:

* (Maybe?) Change a style tag's innerHTML? - just tried it, it does work
* Change a stylesheet link  element's href attribute: `styleLinkElement.setAttribute('href', newUrl);`
* CSSStyleSheet.replace
* CSSStyleSheet.replaceSync
* Adopt a stylesheet: document.adoptedStyleSheets.push(sheet);



!!!
Think i was mistaken here - i thought you could use a stylesheet constructor to load an existing stylesheet (foo.css), but i think I read it wrong.


It may still be possible to do a longer version, something like:

* construct a stylesheet (empty)
* have the document adopt the stylesheet
* load a stylesheet via a css import
*




### Adopt directly from import

Actually, it does work - i did it wrong first time:
```js
	const importedStyleSheet = (await import(path, { with: { type: "css" }})).default; // remember the default you doofus
	document.adoptedStyleSheets.push(importedStyleSheet);

	// Firefox:
	//		ObservableArray SetIndexedValue: Element in ObservableArray backing list does not implement interface CSSStyleSheet.
	// Chrome:
	//		TypeError: Failed to convert value to 'CSSStyleSheet'.

```

Constructed stylesheets
-----------------------

```js
	let constructedStyleSheet = new CSSStyleSheet();

	constructedStyleSheet.replaceSync(cssText);
```

Like this you can create a style from just about any text source you like - a user input, and loaded file etc.
These can then be added to the the document's adopted stylesheets with the technique shown earlier.

NB Parsing problems in the css text seems to silently halt further processing of the sheet; this may be engine-dependant.



js import with type:css
-----------------------

### static import

```js
	import stylesheet from "./$abcd.css" with { type: 'css' };
```

This *does* work, but is throwing up typecheck/syntax errors at the moment in VSCode:

>	Cannot find module './api.css'. Did you mean to set the 'moduleResolution' option to 'nodenext', or to add aliases to the 'paths' option? `ts(2792)`

>	with statement needs parentheses around expression `quick-lint-jsE0089`


In addition, if the imported sheet *itself contains another import*, chrome gives this error:

> api.html:1 @import rules are not allowed here. See https://github.com/WICG/construct-stylesheets/issues/119#issuecomment-588352418.

