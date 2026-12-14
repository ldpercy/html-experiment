/*
**	PageHeader
**

I'd like to get this working, but need to figure out how to inherit the styles

Doing a wholesale import was my first hacky thought, but it doesn't seem to work.
	@import "./style.css";					// doesn't work,
Looks like the import is relative to page the element is registered on, so hard to make generic.
	@import "../[common]/style.css";		// works, but is fragile

This works though:
	@import "/html-experiment/[common]/style.css";
*/


import { getBreadcrumbs } from '../module/url.js';

export class PageHeader extends HTMLElement {
	// static observedAttributes = ["colour"];

	// /** @type {HTMLInputElement} */ colorInput;
	// /** @type {HTMLInputElement} */ textInput;

	basepath = 'html-experiment';
	pageTitle = '';

	constructor() {
		super();

		this.pageTitle = this.innerHTML;

		this.attachShadow({ mode: "open" });
		this.shadowRoot.innerHTML = `
			<style>
				@import "/html-experiment/[common]/component/page-header.css";
			</style>
			<header>
				<h1 id="header-h1">
					<a href="/html-experiment/" class="project-icon"><img src="/html-experiment/favicon.svg"></a>
					<span id="path-links"></span>
					<span id="page-title"></span>
				</h1>
				<nav>
					<a class="colourScheme-selector" href="?colourScheme=light" title="Light colour scheme" data-colourscheme="light">🟓</a>
					<a class="colourScheme-selector" href="?colourScheme=dark" title="Dark colour scheme" data-colourscheme="dark">🟒</a>
				</nav>

				<div id="test-div">

				</div>
			</header>
		`;

		/*
			<a title="To folder" href="./">🖿</a>
			<a title="Parent folder" href="../">🡅</a>
		*/

		/* <a href="">
			<slot name="page-title">Default page title</slot>
		</a> */

		//console.log('this', this);
		//console.log('document', document);
		//console.log('shadowRoot', this.shadowRoot);

		this.shadowRoot.querySelectorAll('.colourScheme-selector').forEach(
			(element) => {
				element.addEventListener(
					'click',
					(event) => {
						event.preventDefault();
						const eventTarget = /** @type {HTMLElement} */ (event.target);		// this cast is awkward - see if there is a 'proper' way
						this.setColourScheme(eventTarget.dataset.colourscheme);
					}
				);
				element.addEventListener(
					'dblclick',
					(event) => {
						event.preventDefault();
						const eventTarget = /** @type {HTMLElement} */ (event.target);		// this cast is awkward - see if there is a 'proper' way
						this.setColourScheme(`${eventTarget.dataset.colourscheme}-layout`);
					}
				);
			}
		);

	}/* constructor */


	connectedCallback() {
		//console.log("Custom element added to page.");

		let url = new URL(location.href);
		//console.log('path:', path);

		let breadcrumb = getBreadcrumbs(url);

		let headerLink = [];

		// breadcrumbs.forEach(
		// 	(value, key) => {
		// 		headerLinks.push(`<a href="${value}">${key.slice(0,-1)}</a>`);
		// 	}
		// );

		//this.shadowRoot.getElementById('test-div').innerHTML = headerLinks.join('');

		let titleLinks = breadcrumb.slice(2,-1).map(
			(simpleLink) => {
				let link = `<a href="${simpleLink.href}">${simpleLink.text.replace('/',' › ')}</a>`;	//🞘
				return link;
			}
		);


		this.shadowRoot.getElementById('path-links').innerHTML = titleLinks.join('');

		this.shadowRoot.getElementById('page-title').innerHTML = `
			<a href="${breadcrumb.at(-1).href}">${this.pageTitle}</a>
		`;


	}/* connectedCallback */

	disconnectedCallback() {
		//console.log("Custom element removed from page.");
	}

	connectedMoveCallback() {
		//console.log("Custom element moved with moveBefore()");
	}

	adoptedCallback() {
		//console.log("Custom element moved to new page.");
	}


	attributeChangedCallback(name, oldValue, newValue) {
		// console.log(
		// 	`Attribute ${name} has changed from ${oldValue} to ${newValue}.`,
		// );
	}

	/** @param {string} schemeName */
	setColourScheme(schemeName) {
		document.documentElement.dataset.colourscheme = schemeName;
	}

}/* class PageHeader */


customElements.define("page-header", PageHeader);
