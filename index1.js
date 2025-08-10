let arr=[1,0,3,4,7,0,8];

for (let i=0;i<arr.length;i++){
    if(arr[i]===0){
        arr.splice(i,1);
        arr.push(0);
    }
}

console.log(arr);