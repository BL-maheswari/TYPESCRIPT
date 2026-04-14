class Student{
    stname:string;
    age:number;
    constructor(stname:string,age:number){
        this.stname=stname;
        this.age=age;
    }

    display():void{
        console.log(`${this.stname} and ${this.age}`);

    }


}
    const s=new Student("mahi",23);
    s.display();