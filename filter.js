// filter out even element

// function fun(ele){
//     if (ele%2!=0) return true;
//     else return false;
// }
// let arr =[1,23,3,545,676,8,533,4,5,3,24,53,35];
// console.log(arr);

// arr = arr.filter(fun);
// console.log(arr);


let brr = [1,2,4,5,6,7,8,9,10];
console.log(brr);
brr = brr.filter(function(ele){
    if (ele%2==0)  return true;
    else return false;
})
console.log(brr);
// brr= brr.filter(ele=>{
//     if (ele<5)  return true;
//     else return false;
// })
// console.log(brr);
brr = brr.filter(ele=>(ele<5))
console.log(brr);


