function addData(data1 : string, data2 : string) : string;

function addData(data1 : number, data2 : number): number;

function addData(data1 : any, data2 : any){
    return data1+ data2;
}

console.log(addData("Hello ", "GeeksforGeeks"));  
console.log(addData(20, 30));


class Data
{  
    public displayData(data: string): number;  
    public displayData(data: number): string;  
    public displayData(data : any): any   
    {  
        if (typeof(data) === 'number')  
            return data.toString();  
        if (typeof(data) === 'string')  
            return data.length;  
    }  
}  

let object = new Data();  
console.log("Result is : " + object.displayData(123456));
let stringData = "GeeksforGeeks";  
console.log("Length of String " +  stringData 
    + " is : " + object.displayData(stringData));