const obj={
    name :"Uday",
    greet:function(){
        return `Hello ,${this.name}`
    }
};

const greetFun=obj.greet.bind(obj);

console.log(greetFun());