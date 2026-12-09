
import * as abstract from './abstract.js';
import { modulo } from '../../../[html-common]/module/Maths.js';


/** Setting
 * @typedef {Object} Setting
 * @property {number}	rotation
 * @property {Alphabet}	plainTextAlphabet
 * @property {Alphabet}	cipherTextAlphabet
 */


/** Alphabet
 * @typedef {Array<string>} Alphabet
 */

/** PositionArray
 * @typedef {Array<number>} PositionArray
 */



export class Cipher extends abstract.Cipher {




	/** @param {Setting} setting */
	constructor(setting) {
		super();
		this.setting = setting;
	}


	// /** @param {number} number */
	// set rotation(number) {
	// 	this.setting.rotation = number;
	// }



	/** cipherText
	 * @param {string} plainText
	 * @return {string}
	 */
	cipherText(plainText) {
		const plainTextArray	= this.getPositionArray(plainText, this.setting.plainTextAlphabet);
		const cipherTextArray	= this.encipherPosition(plainTextArray);
		const result			= this.getText(cipherTextArray, this.setting.cipherTextAlphabet)
		return result;
	}/* cipherText */



	/** plainText
	 * @param {string} cipherText
	 * @return {string}
	 */
	plainText(cipherText) {
		const cipherTextArray	= this.getPositionArray(cipherText, this.setting.cipherTextAlphabet);
		const plainTextArray	= this.decipherPosition(cipherTextArray);
		const result			= this.getText(plainTextArray, this.setting.plainTextAlphabet)
		return result;
	}/* plainText */



	/** getPositionArray
	 * @param {string} text
	 * @param {Alphabet} alphabet
	 * @returns {PositionArray}
	 */
	getPositionArray(text, alphabet) {
		const result = text.split('').map(			// split on characters by default
			(symbol) => (alphabet.includes(symbol)) ? alphabet.indexOf(symbol) : undefined	// this returns minus one for symbols not in the alphabet,
		);

		console.log('getPositionArray',arguments,result)

		return result;
	}/* getPositionArray */


	/** getText
	 * @param {PositionArray} positionArray
	 * @param {Alphabet} alphabet
	 * @returns {string}
	 */
	getText(positionArray, alphabet) {
		const result = positionArray.map(
			(position) => (position >= 0) ? alphabet[position]	: '�'			// should get the replacement char for -1 or undefined
		).join('');
		return result;
	}/* getText */



	/** encipherPosition
	 * @param {PositionArray} positionArray
	 * @returns {PositionArray}
	 */
	encipherPosition(positionArray) {
		return positionArray;
	}/* encipherPosition */


	/** decipherPosition
	 * @param {PositionArray} positionArray
	 * @returns {PositionArray}
	 */
	decipherPosition(positionArray) {
		return positionArray;
	}/* decipherPosition */



}/* Cipher */

