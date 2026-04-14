//local scope

function testlocalscope(){
    let localvar="i am a local";
    console.log(localvar);
}
testlocalscope();
//console.log(localvar); // cannot access outside

//2.global scope

//Variables declared outside any function or block are accessible throughout the entire program.

let globalvar=10;
function testglobescope(){
    console.log(globalvar);
}
console.log(globalvar);
testglobescope();

//class scoped
//Variables declared within a class are accessible to all members

class Student1{
     stname:string="mahi";
      printval():void{
        console.log(`stname:${this.stname}`);
      }
    }

      const st=new Student1();
      st.printval();




