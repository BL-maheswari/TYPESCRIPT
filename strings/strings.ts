let text: string = "Hello TypeScript World";

console.log("Original String:", text);


// 🔹 length
console.log("Length:", text.length);


// 🔹 toUpperCase()
console.log("Uppercase:", text.toUpperCase());


// 🔹 toLowerCase()
console.log("Lowercase:", text.toLowerCase());


// 🔹 charAt()
console.log("Character at index 1:", text.charAt(1));


// 🔹 indexOf()
console.log("Index of 'TypeScript':", text.indexOf("TypeScript"));


// 🔹 lastIndexOf()
console.log("Last index of 'o':", text.lastIndexOf("o"));


// 🔹 includes()
console.log("Includes 'World'?", text.includes("World"));


// 🔹 startsWith()
console.log("Starts with 'Hello'?", text.startsWith("Hello"));


// 🔹 endsWith()
console.log("Ends with 'World'?", text.endsWith("World"));


// 🔹 substring()
console.log("Substring (0,5):", text.substring(0, 5));


// 🔹 slice()
console.log("Slice (6,16):", text.slice(6, 16));


// 🔹 replace()
let replaced = text.replace("World", "JavaScript");
console.log("Replace:", replaced);


// 🔹 split()
let words = text.split(" ");
console.log("Split into words:", words);


// 🔹 trim()
let spacedText: string = "   Hello TS   ";
console.log("Trimmed:", spacedText.trim());


// 🔹 concat()
let newText = text.concat(" Learning is fun!");
console.log("Concatenated:", newText);


// 🔹 repeat()
console.log("Repeat:", "Hi ".repeat(3));