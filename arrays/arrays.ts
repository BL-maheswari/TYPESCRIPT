let numbers: number[] = [10, 20, 30, 40, 50];

console.log("Original Array:", numbers);


// 🔹 push() → add at end
numbers.push(60);
console.log("After push:", numbers);


// 🔹 pop() → remove last
numbers.pop();
console.log("After pop:", numbers);


// 🔹 unshift() → add at beginning
numbers.unshift(5);
console.log("After unshift:", numbers);


// 🔹 shift() → remove first
numbers.shift();
console.log("After shift:", numbers);


// 🔹 splice() → add/remove at specific index
numbers.splice(2, 1, 25); // remove 1 element at index 2, add 25
console.log("After splice:", numbers);


// 🔹 slice() → copy portion
let sliced = numbers.slice(1, 3);
console.log("Sliced array:", sliced);


// 🔹 map() → transform array
let doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);


// 🔹 filter() → filter elements
let greaterThan25 = numbers.filter(num => num > 25);
console.log("Greater than 25:", greaterThan25);


// 🔹 reduce() → sum of elements
let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Sum:", sum);


// 🔹 forEach() → loop
console.log("Using forEach:");
numbers.forEach(num => console.log(num));


// 🔹 find() → first match
let found = numbers.find(num => num > 25);
console.log("First >25:", found);


// 🔹 includes() → check value
console.log("Includes 30?", numbers.includes(30));


// 🔹 indexOf() → find index
console.log("Index of 40:", numbers.indexOf(40));


// 🔹 sort() → sort array
let sorted = [...numbers].sort((a, b) => a - b);
console.log("Sorted:", sorted);


// 🔹 reverse() → reverse array
let reversed = [...numbers].reverse();
console.log("Reversed:", reversed);


// 🔹 concat() → merge arrays
let moreNumbers = [70, 80];
let combined = numbers.concat(moreNumbers);
console.log("Combined:", combined);