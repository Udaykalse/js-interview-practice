function abc (a){
   return function(b){
        return function (c){
            return a*b*c;
        }
    }
}

console.log(abc(2)(3)(4)); 