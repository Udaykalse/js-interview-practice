const num1=[1,2,3];
const num2=[4,5,6,7];

const finalNums=[...num1,...num2];
function sum (...numbers){
    return numbers;
}

console.log(sum(num1,num2));