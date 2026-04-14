class Vehicle{
    model:string;
    type:string;
    cost:number;

    constructor(model:string,type:string,cost:number){
        this.model=model;
        this.type=type;
        this.cost=cost;
    }
    display(): string{
        return `model:${this.model} and type:${this.type} and cost:${this.cost}`;
    }
}

 const veh=new Vehicle("BMW","CAR",500000);
 console.log(veh.display());