const user={
    name :"uday",
    address:{
        city:"hyderabad",
    }
}

console.log(user?.name);
console.log(user?.address?.city);
console.log(user?.address?.city?.pin);