Container
=========



https://developer.mozilla.org/en-US/docs/Web/CSS/@container




Container style queries
-----------------------

```css
@container style(--themeBackground),
	not style(background-color: red),
	style(color: green) and style(background-color: transparent),
	style(--themeColor: blue) or style(--themeColor: purple) {
	/* <stylesheet> */
}
```


Size Containers
---------------

https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type

Containers need their owns sizes:

>Size containers additionally have size containment applied to them — this turns off the ability of an element to get size information from its contents, which is important for container queries to avoid infinite loops. If this were not the case, a CSS rule inside a container query could change the content size, which in turn could make the query evaluate to false and change the parent element's size, which in turn could change the content size and flip the query back to true, and so on. This sequence would then repeat itself in an endless loop.
>
>The container size has to be set by context, such as block-level elements that stretch to the full width of their parent, or explicitly defined. If a contextual or explicit size is not available, elements with size containment will collapse.