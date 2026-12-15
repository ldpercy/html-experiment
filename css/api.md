CSS api
=======





Methods
-------

	window.getComputedStyle(someElement)




	someElement.style.setProperty('--stroke-width', strokeWidth);




Dynamic load
------------

A few different techniques:

* (Maybe?) Change a style tag's inner?
* Change a stylesheet link  element's href attribute: `styleLinkElement.setAttribute('href', newUrl);`
* CSSStyleSheet.replace
* CSSStyleSheet.replaceSync
* Adopt a stylesheet: document.adoptedStyleSheets.push(sheet);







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

