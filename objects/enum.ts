//TypeScript enums allow us to define or declare a set of named constants 
// i.e. a collection of related values
//  which could either be in the form of a string or number or any other data type.


enum iplteams{
    mi,
    lsg,
    rcb,
    gt,
    kkr,
    csk,
    rr,
    pbks,
    dc,
}
console.log(iplteams);
console.log(iplteams.dc);


enum fruitsName {
    Apple = "APPLE",
    Banana = "Banana",
    Mango = "Mango",
    Papaya = "Papaya"
}
console.log(fruitsName);

console.log("Fruit name is : " + fruitsName.Apple);