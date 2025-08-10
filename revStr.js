let str = "UDAY";

function revStr(str){
    let reversedStr = str.split("").reverse().join("");
    return reversedStr;
}

console.log(revStr(str)); 