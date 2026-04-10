
function Operattion(a,b,callback){
    return callback(a,b);
}

function multiply(a,b){
    return a * b;
}
function divide(a,b){
    return a / b;
}

console.log("The multiplicatioin is: ",Operattion(8,7,multiply));
console.log("The divition is: ",Operattion(20,5,divide));
