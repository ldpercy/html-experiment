
import * as cipher from './cipher.js';
import { modulo } from '../../[html-common]/module/Maths.js';


/** Setting
 * @typedef {Object} Setting
 * @property {number}	rotate
 * @property {array}	alphabet
 */


export class Rot extends cipher.Cipher {


	/** @param {Setting} setting */
	// constructor(setting) {
	// 	super();
	// }


	/** @param {number} number */
	set rotate(number) {
		this.setting.rotate = number;
	}


	/** @param {string} plainText */
	cipherText(plainText) {

		let result = plainText.split('').map(
			(char) => {
				let alphabetPosition	= this.setting.alphabet.indexOf(char);
				let cipherPosition		= modulo(alphabetPosition + this.setting.rotate, this.setting.alphabet.length);
				let result = (alphabetPosition === -1) ? char : this.setting.alphabet[cipherPosition];
				return result;
			}
		).join('');

		return result;
	}/* cipherText */


	/** @param {string} cipherText */
	plainText(cipherText) {

		let result = cipherText.split('').map(
			(char) => {
				let alphabetPosition	= this.setting.alphabet.indexOf(char);
				let cipherPosition		= modulo(alphabetPosition - this.setting.rotate, this.setting.alphabet.length);
				let result = (alphabetPosition === -1) ? char : this.setting.alphabet[cipherPosition];
				return result;
			}
		).join('');

		return result;
	}/* plainText */



}/* Rot */