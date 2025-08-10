function genAcronym(phrase){
    return phrase
    .split(/\s+/)
    .map(word=>word[0].toUpperCase())
    .join('');
}

console.log(genAcronym("Portable network graphics"));