/*
**	abstract.js

NOTE:
This is strictly for fun & experimentation
Not actually meant for anything remotely serious


The strings should perhaps be changed to byte arrays?

*/

/** Setting
 * @typedef {Object} Setting
 */




export class Cipher {

	/** @type {Setting} */
	setting;

	/** @param {Setting} setting */
	constructor(setting) {
		this.setting = setting;
	}

	/**
	 * @param {string} plainText
	 * @returns {string}
	 */
	cipherText(plainText) { return plainText; }

	/**
	 * @param {string} cipherText
	 * @returns {string}
	 */
	plainText(cipherText) { return cipherText; }





}/* Cipher */








