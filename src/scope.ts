// until what point you can do something
//choosing var and let is depends on scope


// Global (Entry door - globally accessed by anywhere) all 3 (outside the function, if blocks, )
var globalVar = 'I am a var in Global scope'; 
console.log(globalVar); 

// function scope - Works only inside functions (both global and function for all the 3 variables )- Accessible inside 
function functionScopeVariable(){
    var functionVar = 'I am a function' // declared function variable 
    console.log(functionVar); 
}
functionScopeVariable(); 
// console.log(functionVar); // throws Error functionVar is not defined outside the function 
// Block scope 
if (true){
    var blockVar = 'I am a var in a block ';
    let blockLet = 'I am a let in a block'; 
    const blockConst = 'I am const in a block'; 
    console.log(blockVar);
    console.log(blockLet); 
    console.log(blockConst); 
}

console.log(blockVar); // Works- But it escapes so thats a bad behavior; var ignores block scope 
// console.log(blockLet); throws error - is not defined 
// console.log(blockConst); 

// ? if values can change - use let or var 
// values never change use const 
// Var is only capable of using global and within function 
// let is too restrictive , can only be accessed inside the function and methods. 
// functionVariable is never accessed outside function 