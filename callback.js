// call back function wo function hai jo function ke andar pass hota hai

function product(a,b,c){
    return a*b*c;

}
function fun(x,y){
    a=x(4,5,6);
    console.log(a-y);
}

fun(product,9);