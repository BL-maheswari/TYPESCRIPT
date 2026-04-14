//n JavaScript, arrays consist of values of the same type, but sometimes we need to store 
// a collection of values of different types in a single variable. TypeScript offers tuples for this purpose. 
// Tuples are similar to structures in C programming and can be passed as parameters in function calls.


let one_tuple:[number,string,boolean] =[21,"mahi",true];
console.log(one_tuple);
one_tuple.push(22);
one_tuple.push("hello");
console.log(one_tuple);
console.log(one_tuple.length);
console.log(one_tuple.pop());

// we cannot delete the particular elememt which are fixed in size

