var a=10;
(
    function (){
        console.log(a);
        var a=20;
        console.log(a);
    }
)();

// immediately Invoked Function Expreesion