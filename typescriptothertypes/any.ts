//Any is a data type in TypeScript. Any type is used when we deal with third-party programs
//  and expect any variable but we don't know the exact type of variable. 
// Any data type is used because it helps in opt-in and opt-out of type checking during compilation.

let temp:any;
temp="hi";
temp=2;
temp=true;

console.log(temp);


var New_Array : any[]=[1,"data1"];
New_Array.push("data2");
New_Array.push(2)
New_Array.push("data3");
New_Array.push(3)
console.log(New_Array)