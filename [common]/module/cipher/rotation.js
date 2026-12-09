/*
**	rotation.js

A simple rotation cipher for things like caesar, rot13 etc

*/


import * as substitution from './substitution.js';
import { modulo } from '../../../[html-common]/module/Maths.js';


/** Setting
 * @typedef		{Object} 	Setting
 * @property	{number}	rotation
 * @property	{array}		plainTextAlphabet
 * @property	{array}		cipherTextAlphabet
 */


export class Cipher extends substitution.Cipher {


	/** @param {Setting} setting */
	// constructor(setting) {
	// 	super();
	// }


	/** @param {number} number */
	set rotation(number) {
		this.setting.rotation = number;
	}


	/** encipherPosition
	 * @param {substitution.PositionArray} positionArray
	 * @returns {substitution.PositionArray}
	 */
	encipherPosition(positionArray) {

		const result = positionArray.map(
			(position) => modulo(position + this.setting.rotation, this.setting.cipherTextAlphabet.length)
		);
		return result;

	}/* encipherPosition */


	/** decipherPosition
	 * @param {substitution.PositionArray} positionArray
	 * @returns {substitution.PositionArray}
	 */
	decipherPosition(positionArray) {

		const result = positionArray.map(
			(position) => modulo(position - this.setting.rotation, this.setting.plainTextAlphabet.length)
		);
		return result;

	}/* decipherPosition */



}/* Cipher */


