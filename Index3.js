const user={
    name:"Ajay",
    age:31,
    country:"India"
};

const keys=["name","country"];
// const keys=[this.user.name,this.user.country];


// console.log(user.name);

keys.forEach((key)=>{
    console.log(`${keys}:  ${user[key]}`);
})

console.log(user[keys[1]]);