function charFreq(str){
    const freq={};

    for(let char of str.toLowerCase()){
        if(char===' ') continue;
        freq[char]=(freq[char] || 0)+1;
    }

    return freq;
}

console.log(charFreq("Hello Uday qwertyhvfdfdguiulgkjmvnbcx"));