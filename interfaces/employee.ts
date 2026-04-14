interface Employee{
    id:number;
    address:string;
    salary:number;

}
const developer:Employee={
    id:1,
    address:"anantapur",
    salary:40000,
}
console.log(`${developer.id},${developer.address},${developer.salary}`);


interface Animal {
    name: string;
    sound: () => void;
}

class Dog implements Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    sound() {
        console.log(`${this.name} says: Woof!`);
    }
}

const myDog = new Dog("Buddy");
myDog.sound();