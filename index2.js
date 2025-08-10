let arr1=[1,4,7];
let arr2=[3,4,5,8];

const combined=[...arr1,...arr2];
console.log(combined);

const ans =combined.sort((a,b)=>{
    return b-a;
});

console.log(ans);