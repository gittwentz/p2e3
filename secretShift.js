const randomDecimal = Math.random(); // random decimal number
console.log(`randomDecimal: ${randomDecimal}`);
const min = 3; // set the min range
const max = 33; // set the max range
console.log(`Minimum and Maximum range: ${min} - ${max}`);

// ## Step 2 🧩
// Determine the desired range of numbers for our secret shift value, which is between 3 and 33.
// 33 - 3 + 1 = possible 31 numbers
const range = max - min + 1; 
console.log(`range: ${range}`);


// Multiply by rang
const randomInRange = (Math.random() * range); 
console.log(`randomInRange: ${randomInRange}`);

// ## Question 1 🤔
// Why did we add 1 to the difference between 33 and 3?
// ## A: We add 1 so that both the minimum (3) and maximum (33) can be picked.
// Without the +1, random numbers would only go from 3 to 32.

// ## Question 2 🤔
// How does multiplying `randomDecimal` by `range` help us get a number within our desired range?
// ## A: multiplying by the range stretches that 0–1 random decimal to match your desired range’s size.

// ## Step 4 🧩
// Round down the decimal number obtained in Step 3 to get a whole integer.
// ## A: Math.floor(randomInRange) - Rounds down to the nearest whole number of the randomInRange
const randomInt = Math.floor(randomInRange);

console.log(`randomInt: ${randomInt}`);

// ## Question 3 🤔
// Why do we use the `Math.floor()` function instead of other rounding methods like `Math.round()`?
// ## A: to round down to the nearest whole number - rounding up could put us past our desired number range

// ## Step 5 🧩
// Adjust the integer obtained in Step 4 to fit within the range of 3 to 33, inclusive.


const shiftRange = randomInt + min;
console.log(`shiftRange: ${shiftRange}`);

// ## Question 4 🤔
// How does adding 3 to `randomInt` ensure that our final `shiftValue` is between 3 and 33?
// ## A: randomInt is between 0 and range - 1 adding 3 to the randomInt to get to our desired 3 and 33