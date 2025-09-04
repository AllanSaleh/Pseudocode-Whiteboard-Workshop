// Example 1
// Problem
// Add two numbers and return the sum

// Input
// num1 (number), num2 (number)

// Output
// (number) the sum of a and b

// Pseudocode
// 1. Create variable called sum set to a plus b
// 2. return sum

function add(num1, num2) {
  let sum = num1 + num2;
  return sum;
}

console.log(add(2, 3));

// Example 2
// Problem
// Return a greeting message, if no name is provided, use friend

// Input
// name (string)

// Output
// (string) greeting message

// Pseudocode
// X 1. Check to see if there's a name or if theres an empty string set to the name
// X 2. IF dont have a name, return Hello friend
// 3. ELSE return Hello name

function greet(name) {
  if (!name) {
    return 'Hello, friend!';
  } else {
    return `Hello, ${name}!`;
  }
}

console.log(greet(''));

console.log(greet('Ben'));

// Example 3
// Problem
// Given an array of numbers, return the largest number

// Input
// (array) arrOfNumbers

// Output
// (number) largestNumber

const numbers = [5, 9, 3, 7, 8];
// Pseudocode
// Solution 1
// return Math.max(arrayOfNumbers)
const getLargest = (numbers) => {
  return Math.max.apply(null, numbers);
  // return Math.max(...numbers);
};

console.log(getLargest(numbers));

// console.log(getLargest(5, 9, 3, 7, 8));

// Solution 2
// 1. Sort array in Descending order
// 2. return the number at index 0

const getLargest2 = (numbers) => {
  numbers.sort((a, b) => b - a);
  console.log(numbers);
  return numbers[0];
};

console.log(getLargest2(numbers));

// Solution 3
// 0. Create a variable called largest and set it to the first element in the number array
// 1. Loop through the array of numbers
// 2. check to see if the number is bigger than largest variable
// 3. if it is bigger
//      set largest to that number
// 4. return the largest

const getLargest3 = (numbers) => {
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
};

console.log('Sol 3:', getLargest3(numbers));

// Challenge
// Problem
// Return how many vowels are in a string, ignore case.

const str = 'Hello there';
// {'H':1, e:3, o:1}
// Example
// Problem
// Given a string, return the first unique character

// Input
// (string) text

// Output
// (Char) first unique letter

// Pseudocode
// 1. Start function called firstUniqueCharacter, it takes text as param
function firstUniqueCharacter(text) {
  // lowercase and remove space
  const input = text.toLowerCase().split(' ').join('');
  // 2. Make an empty object to keep track of the frequency of characters
  const freq = {};

  // 3. Loop over every character inside the text
  for (let i = 0; i < input.length; i++) {
    //    - If we haven't seen this letter before, put it inside the object
    //    - If we haven't seen it, add 1 to it as a value
    const ch = input[i];
    //    - if we have seen it, then increment the character in the object by 1
    freq[ch] = (freq[ch] || 0) + 1;
  }
  console.log(freq);

  // 4. Loop over every character inside the text
  for (let i = 0; i < input.length; i++) {
    //        - Look at every letter's count in the object
    //        - If a letter count is exactly 1, return that letter right away
    // hellothere
    const ch = input[i];
    if (freq[ch] === 1) return ch;
  }

  // 5. If there is no unique characters, then return null
  return null;
}

console.log(firstUniqueCharacter('Hello there'));

console.log(firstUniqueCharacter('Alla'));

