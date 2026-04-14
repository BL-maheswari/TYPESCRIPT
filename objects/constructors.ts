class Person{
    username:string;
    address:string;

    constructor(username:string,address:string){
        this.username=username;
        this.address=address;
    }
}
 const per=new Person("mahi","anantapur");
 console.log(`${per.username},${per.address}`);