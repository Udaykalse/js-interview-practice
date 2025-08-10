function sum(num1,num2){
    "use strict";
    num1=100;
    num2=200;
    console.log(num1 + num2);
    return arguments[0] + arguments[1];
    console.log(num1 + num2);
}

console.log(sum(10,10));
