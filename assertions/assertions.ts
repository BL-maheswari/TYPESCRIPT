// assertions allow developers to overide the compilers infered type ,
// they can specify the specific type of the value


let str:any="maheswariipperu";
let valuelength:number=(str as string).length;
console.log(valuelength);

function getValue(): any {
  return 'Hello, TypeScript!';
}

let strLength: number = (getValue() as string).length;
console.log(strLength);
