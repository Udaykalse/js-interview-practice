const str ='Hey JS! You R AMAZING';
const vowels=['a','e','i','o','u'];

function cVowels(data){
    let count=0;
    data.toLowerCase().split("").forEach((ch) => {
        vowels.includes(ch) && count++;
    });
    return count;
}


console.log(cVowels(str));
