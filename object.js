// object is kind of like map/dictionary where we have "key-value" pairs
var detials =["ayush",25,95.9,false];

let x = {
    name:"ayush",
    age:19,
    persentage: 96.5,
    'r7ty8ery9rd': false
};
// console.log(x);
// console.log(x.age);
// x.age=40;
// console.log(x.age);
// x['age'] = 50;
// console.log(x.age);
for (const key in x) {
    
        console.log( x[key]);
        
    
}