function paliStr(str){
    const revStr=str.split('').reverse().join('');
    return str === revStr;
}

let rStr=paliStr("Mdam");
console.log(rStr);