let arr = [7,-8,-4,-3,5];
console.log(arr);
// arr = arr.sort((a,b)=>(a-b));//arreange in accending order
// console.log(arr); 

// arrange in decending order
// arr = arr.sort((a,b)=>(b-a));
// console.log(arr);

// abs sort
arr = arr.sort((a,b)=> Math.abs(a)-Math.abs(b));
console.log(arr);