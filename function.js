function OnetoN(n){
    for(let i=1;i<=n;i++){
        console.log(i);
    }
    console.log()
}

// OnetoN(6);
// OnetoN(9);
// OnetoN(19);

// let a=5;
//     b=6;
// console.log(Math.abs(a*a)+Math.abs(b*b));    

function eqn(a,b){
     return(Math.abs(a*a*a)+Math.abs(b*b*b));
}
console.log(eqn(3,4));