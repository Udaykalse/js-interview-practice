var outer ="outer line 1scope";

function innerScope(){
    let outer ="inner line 1 scope";
    console.log(outer);
}
var outer ="below line 1 scope";
innerScope();