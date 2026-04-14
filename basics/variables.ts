//var --> function scopeed
// Note => Avoid using var in modern TypeScript due to its unpredictable behavior.

// function test(){
//     var globvar="i am function scoped varibale";
//     console.log(globvar);
// }
// test(); 

// let-->block level

let cou=5;
if(cou>0){
    let msg=("i am block scoped value");
    cou--;
}
console.log(cou); //Cannot find name 'msg'.

//const --> similar to let in terms of scoping 
// reinitialization is not possible






