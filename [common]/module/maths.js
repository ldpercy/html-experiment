//
//	Maths
//
//	Here for a couple of legacy uses, prefer the one in html-common where possible
//	Actually nothing using this right now afaict, could be used for testing things before moving to html-common I guess
//




export const TAU = 2 * Math.PI;


/* significantFigures
Returns a function that will call toPrecision with the supplied number of significant figures
*/
export function significantFigures(integer) {
	return (number) => { return number.toPrecision(integer) }
}


/* equalToPrecision
This won't always do what you want, for example comparing a nearby float to an int `toPrecision` will rarely yield equal.
Need better ways of comparing numbers in those circumstances.
*/
export function equalToPrecision(precision, n1, n2) {
	return (n1.toPrecision(precision) === n2.toPrecision(precision))
}

export function equalToFixed(digits, n1, n2) {
	//console.log('equalToFixed:',arguments, n1.toFixed(digits), n2.toFixed(digits));
	return (n1.toFixed(digits) === n2.toFixed(digits));
}



//
// geometry
//


export function radiansToDegrees(radians) {
	return (radians/Math.PI) * 180;
}

export function degreesToRadians(degrees) {
	return (degrees/180) * Math.PI;
}

export function degreesToRadiansPi(degrees) {
	return (degrees/180);
}

export function degreesToRadiansTau(degrees) {
	return (degrees/360);
}



//
// number bases
//

export function baseSize(base, number) {
	let power = 0;
	while (base**power <= number) { power++; }
	return power;
}

export function numberToBase(number, base) {
	let result = {};
	let remainder = number;
	let power = 0;
	let placeKey = 0;
	let placeVal = 0;
	while (remainder > 0) {
		placeKey = base**power;
		placeVal = remainder % base;
		result[placeKey] = placeVal;
		remainder = (remainder - placeVal)/ base;
		power++;
	}
	return result;
}


/* Similar to above but doesn't use zero
*/
export function numberToBaseN(number, base) {
	let result = {};
	let remainder = number;
	let power = 0;
	let placeKey = 0;
	let placeVal = 0;
	while (remainder > 0) {
		placeKey = base**power;
		placeVal = ((remainder % base) === 0) ? base : remainder % base;

		result[placeKey] = placeVal;
		remainder = (remainder - placeVal)/ base;
		power++;
	}
	return result;
}

//
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
//

export function getRandomInt(min, max) {
	const minCeiled = Math.ceil(min);
	const maxFloored = Math.floor(max);
	return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

export function getRandomIntInclusive(min, max) {
	const minCeiled = Math.ceil(min);
	const maxFloored = Math.floor(max);
	return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}






